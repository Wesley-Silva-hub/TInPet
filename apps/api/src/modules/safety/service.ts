import type { contentReportInputSchema, ReportContentType, reportInputSchema } from '@tinpet/shared'
import type { z } from 'zod'
import type { AuthUser } from '../../shared/auth'
import type { AppDeps } from '../../shared/context'
import { badRequest, notFound } from '../../shared/errors'

interface ReportedContent {
  authorId: string
  excerpt: string
  imageKey: string | null
}

export function createSafetyService({ db }: AppDeps) {
  /** Autor e cópia do conteúdo. Mensagem só pode ser denunciada por quem está na conversa. */
  async function findContent(
    user: AuthUser,
    type: ReportContentType,
    id: string,
  ): Promise<ReportedContent | null> {
    switch (type) {
      case 'POST': {
        const row = await db.post.findUnique({ where: { id } })
        return row && { authorId: row.authorId, excerpt: row.caption, imageKey: row.imageKey }
      }
      case 'COMMENT': {
        const row = await db.postComment.findUnique({ where: { id } })
        return row && { authorId: row.authorId, excerpt: row.content, imageKey: null }
      }
      case 'STORY': {
        const row = await db.story.findUnique({ where: { id } })
        return row && { authorId: row.authorId, excerpt: row.caption, imageKey: row.imageKey }
      }
      case 'EVENT': {
        const row = await db.petEvent.findUnique({ where: { id } })
        const excerpt = row ? [row.title, row.description].filter(Boolean).join(': ') : ''
        return row && { authorId: row.organizerId, excerpt, imageKey: null }
      }
      case 'REVIEW': {
        const row = await db.storeReview.findUnique({ where: { id } })
        return row && { authorId: row.authorId, excerpt: row.comment, imageKey: null }
      }
      case 'MESSAGE': {
        const row = await db.message.findFirst({
          where: {
            id,
            match: { OR: [{ petA: { ownerId: user.id } }, { petB: { ownerId: user.id } }] },
          },
        })
        return row && { authorId: row.senderId, excerpt: row.content, imageKey: null }
      }
    }
  }

  async function assertOtherUser(user: AuthUser, targetId: string) {
    if (targetId === user.id) throw badRequest('SELF_TARGET', 'Ação não permitida em si mesmo')
    const exists = await db.user.count({ where: { id: targetId } })
    if (!exists) throw notFound('Usuário')
  }

  return {
    /** Bloqueio esconde os dois lados do feed, perfis e conversas, e desfaz matches existentes. */
    async block(user: AuthUser, targetId: string) {
      await assertOtherUser(user, targetId)
      await db.$transaction([
        db.block.upsert({
          where: { blockerId_blockedId: { blockerId: user.id, blockedId: targetId } },
          create: { blockerId: user.id, blockedId: targetId },
          update: {},
        }),
        db.match.updateMany({
          where: {
            unmatchedAt: null,
            OR: [
              { petA: { ownerId: user.id }, petB: { ownerId: targetId } },
              { petA: { ownerId: targetId }, petB: { ownerId: user.id } },
            ],
          },
          data: { unmatchedAt: new Date() },
        }),
      ])
    },

    async unblock(user: AuthUser, targetId: string) {
      await db.block.deleteMany({ where: { blockerId: user.id, blockedId: targetId } })
    },

    async report(user: AuthUser, targetId: string, input: z.output<typeof reportInputSchema>) {
      await assertOtherUser(user, targetId)
      await db.report.create({
        data: { reporterId: user.id, reportedId: targetId, ...input },
      })
    },

    /** Denuncia um conteúdo; repetir uma denúncia ainda aberta não cria outra. */
    async reportContent(user: AuthUser, input: z.output<typeof contentReportInputSchema>) {
      const content = await findContent(user, input.type, input.id)
      if (!content) throw notFound('Conteúdo')
      if (content.authorId === user.id) {
        throw badRequest('SELF_TARGET', 'Você não pode denunciar o próprio conteúdo')
      }
      const target = { reporterId: user.id, contentType: input.type, contentId: input.id }
      if (await db.report.count({ where: { ...target, resolvedAt: null } })) return
      await db.report.create({
        data: {
          ...target,
          reportedId: content.authorId,
          reason: input.reason,
          details: input.details,
          contentExcerpt: content.excerpt.slice(0, 500),
          contentImageKey: content.imageKey,
        },
      })
    },
  }
}
