import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Logo } from '../../components/Logo'

const UPDATED = '29 de novembro de 2026'
/** E-mail público de contato (VITE_CONTACT_EMAIL); sem ele, o canal é o GitHub do projeto. */
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL as string | undefined
const ISSUES_URL = 'https://github.com/Wesley-Silva-hub/TInPet/issues'

function Contact() {
  return CONTACT_EMAIL ? (
    <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline">
      {CONTACT_EMAIL}
    </a>
  ) : (
    <a href={ISSUES_URL} className="font-semibold underline">
      página de contato do projeto
    </a>
  )
}

function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-2xl px-5 py-8">
      <Link to="/" aria-label="TinPet, início">
        <Logo />
      </Link>
      <article className="mt-8 flex flex-col gap-4 leading-relaxed [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1 [&_ul]:pl-5">
        <h1 className="text-3xl font-semibold">{title}</h1>
        <p className="text-muted">Atualizado em {UPDATED}.</p>
        {children}
      </article>
      <nav
        aria-label="Documentos"
        className="mt-10 flex flex-wrap gap-4 border-t border-line pt-6 text-sm [&_a]:underline"
      >
        <Link to="/termos">Termos de uso</Link>
        <Link to="/privacidade">Privacidade</Link>
        <Link to="/seguranca-infantil">Segurança infantil</Link>
        <Link to="/excluir-conta">Excluir conta</Link>
      </nav>
    </main>
  )
}

export function TermsPage() {
  return (
    <LegalPage title="Termos de uso do TinPet">
      <h2>Quem pode usar</h2>
      <p>
        O TinPet é só para pessoas com 18 anos ou mais. Ao criar a conta, você aceita estes termos.
      </p>

      <h2>O que não é permitido</h2>
      <ul>
        <li>conteúdo sexual, violento, de ódio, assédio, ameaça ou golpe;</li>
        <li>qualquer forma de abuso ou exploração sexual de crianças e adolescentes;</li>
        <li>maus-tratos, rinhas ou venda de animais;</li>
        <li>perfil falso, uso de foto de outra pessoa sem autorização e spam.</li>
      </ul>

      <h2>Denúncia, bloqueio e moderação</h2>
      <p>
        Toda publicação, comentário, story, evento, avaliação, mensagem e perfil pode ser denunciado
        pelo botão de bandeira, e você pode bloquear qualquer pessoa. A moderação analisa as
        denúncias e pode apagar o conteúdo ou suspender a conta.
      </p>

      <h2>O que é seu</h2>
      <p>
        O que você publica continua seu. Você só autoriza o TinPet a guardar e mostrar esse conteúdo
        dentro do app enquanto ele estiver publicado.
      </p>

      <h2>Lojas, passeadores e eventos</h2>
      <p>
        O TinPet divulga anúncios, passeadores e eventos, mas não vende, não recebe pagamentos e não
        participa do acordo entre as partes. Anúncios impulsionados aparecem como patrocinados.
      </p>

      <h2>Saúde do pet</h2>
      <p>
        Lembretes e informações sobre raças são gerais e não substituem o veterinário. Confirme
        sempre doses e vacinas com um profissional.
      </p>

      <h2>Contato</h2>
      <p>
        Fale com a gente pelo <Contact />.
      </p>
    </LegalPage>
  )
}

export function PrivacyPage() {
  return (
    <LegalPage title="Política de privacidade do TinPet">
      <p>
        Esta política explica quais dados o aplicativo e o site TinPet tratam, por quê e como você
        controla isso, conforme a Lei Geral de Proteção de Dados (LGPD).
      </p>

      <h2>Dados que coletamos</h2>
      <ul>
        <li>Conta: nome, e-mail, data de nascimento e senha (guardada só como hash).</li>
        <li>Perfil opcional: foto, bio, estado civil, profissão, cidade e estado.</li>
        <li>Empresas: nome fantasia, CNPJ, telefone, site e endereço comercial.</li>
        <li>Pets: fotos, raça, idade, vacinas, remédios, consultas e peso.</li>
        <li>
          Conteúdo e interações: publicações, stories, comentários, curtidas, matches, mensagens,
          eventos, avaliações, passeios, alertas e avistamentos de pet perdido, denúncias e
          bloqueios.
        </li>
        <li>Localização aproximada, só com o seu consentimento.</li>
        <li>
          Dados técnicos: endereço IP nos registros do servidor, sessões e, se você ativar, a
          inscrição de notificações do aparelho.
        </li>
      </ul>

      <h2>Para que usamos</h2>
      <p>
        Para fazer o app funcionar (mostrar pets, eventos e lojas perto de você, entregar mensagens,
        avisos e lembretes), escolher ofertas pela espécie do seu pet e pela região, proteger a
        comunidade e cumprir a lei. Não vendemos seus dados.
      </p>

      <h2>Localização</h2>
      <p>
        O perfil e os eventos guardam coordenadas arredondadas (cerca de 1 km). Outras pessoas veem
        só a distância aproximada. No avistamento de um pet perdido, o ponto (cerca de 100 m)
        aparece apenas para o tutor daquele pet. Você revoga o uso em Configurações, e a localização
        do perfil é apagada.
      </p>

      <h2>Quem mais trata os dados</h2>
      <ul>
        <li>Supabase: banco de dados e fotos (Canadá).</li>
        <li>Render: servidor do aplicativo (Estados Unidos).</li>
        <li>Vercel: hospedagem do site e encaminhamento das requisições.</li>
        <li>Resend: envio do e-mail de redefinição de senha, quando ativado.</li>
        <li>Google, Mozilla ou Apple: entrega das notificações que você ativar.</li>
        <li>Google Fonts: fontes do site (recebe seu endereço IP).</li>
      </ul>
      <p>As conexões usam HTTPS. Isso inclui transferência internacional de dados.</p>

      <h2>Por quanto tempo</h2>
      <p>
        Enquanto a conta existir. Stories são apagados depois de 24 horas. Ao excluir a conta,
        apagamos perfil, pets, fotos, publicações e mensagens enviadas. Denúncias que você fez são
        mantidas sem sua identificação, para a moderação. Registros técnicos dos servidores seguem o
        prazo de cada provedor.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Em Configurações você baixa seus dados, corrige, revoga a localização e exclui a conta. Veja
        também{' '}
        <Link to="/excluir-conta" className="underline">
          como excluir a conta
        </Link>
        . Para qualquer pedido, fale com o responsável pelos dados: <Contact />.
      </p>

      <h2>Crianças e adolescentes</h2>
      <p>
        O TinPet é para maiores de 18 anos. Veja os{' '}
        <Link to="/seguranca-infantil" className="underline">
          padrões de segurança infantil
        </Link>
        .
      </p>
    </LegalPage>
  )
}

export function ChildSafetyPage() {
  return (
    <LegalPage title="Padrões de segurança infantil do TinPet">
      <p>
        O TinPet proíbe qualquer forma de abuso e exploração sexual de crianças e adolescentes
        (CSAE), incluindo material de abuso sexual infantil (CSAM), aliciamento, sextorsão e
        tráfico.
      </p>
      <h2>O que fazemos</h2>
      <ul>
        <li>o cadastro exige 18 anos ou mais;</li>
        <li>
          qualquer conteúdo ou perfil pode ser denunciado no app, com o motivo “Risco a criança ou
          adolescente”;
        </li>
        <li>a moderação remove o conteúdo e suspende a conta;</li>
        <li>
          material de abuso confirmado é comunicado às autoridades brasileiras competentes, conforme
          a lei.
        </li>
      </ul>
      <h2>Como denunciar</h2>
      <p>
        No app, toque na bandeira do conteúdo ou em “Denunciar” no perfil. Você também pode falar
        com o responsável por segurança infantil do TinPet: <Contact />. Em risco imediato, ligue
        190. O Disque 100 recebe denúncias de violência contra crianças e adolescentes, e a SaferNet
        Brasil recebe denúncias de crimes na internet.
      </p>
      <h2 lang="en">Summary in English</h2>
      <p lang="en">
        TinPet strictly prohibits child sexual abuse and exploitation (CSAE). Users must be 18 or
        older, can report any content or profile in the app, and confirmed CSAM is removed and
        reported to the competent authorities.
      </p>
    </LegalPage>
  )
}

export function DeleteAccountPage() {
  return (
    <LegalPage title="Excluir sua conta do TinPet">
      <h2>Pelo app ou pelo site</h2>
      <ol className="flex list-decimal flex-col gap-1 pl-5">
        <li>
          <Link to="/entrar" className="font-semibold underline">
            Entre na sua conta
          </Link>{' '}
          (não precisa ter o aplicativo instalado).
        </li>
        <li>Abra Configurações e vá até “Excluir conta”.</li>
        <li>Confirme com a sua senha. A exclusão é imediata e definitiva.</li>
      </ol>
      <h2>Não consegue entrar?</h2>
      <p>
        Peça a exclusão pelo contato <Contact />, usando o e-mail da conta. Não envie sua senha.
      </p>
      <h2>O que é apagado</h2>
      <p>
        Perfil, e-mail, pets, dados de saúde do pet, fotos, publicações, stories, comentários,
        curtidas, matches, mensagens enviadas, eventos, avaliações, passeios e inscrições de
        notificação.
      </p>
      <h2>O que é mantido</h2>
      <p>
        Denúncias que você fez, sem a sua identificação, para a moderação; e registros técnicos dos
        servidores, pelo prazo de cada provedor.
      </p>
    </LegalPage>
  )
}
