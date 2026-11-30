# Publicar o TinPet na Play Store

Conferido na ajuda oficial do Play Console em 29/11/2026. As telas mudam: se algo estiver diferente, vale o que o Play Console pedir.

## Custos

| Item | Valor | Obrigatório? |
|---|---|---|
| Conta de desenvolvedor do Google Play | US$ 25, uma vez | Sim |
| Teste fechado e publicação | US$ 0 | Sim |
| Render pago (API nunca dorme) | a partir de US$ 7/mês | Recomendado durante o teste e a revisão |
| Vercel Pro | a partir de US$ 20/mês por pessoa | Só se o TinPet passar a gerar receita (o plano Hobby é não comercial) |
| Domínio .com.br | cerca de R$ 40/ano | Não |

Confira os preços do Render, da Vercel e do domínio antes de assinar. O valor em reais dos US$ 25 depende do câmbio e do IOF do cartão.

## Prazo

A regra é **12 testadores inscritos por 14 dias seguidos**, para contas pessoais criadas depois de 13/11/2023.

1. Criar a conta e verificar identidade, celular Android e telefone: alguns dias.
2. Revisão do primeiro envio: alguns dias.
3. Teste fechado: 14 dias corridos com pelo menos 12 inscritos o tempo todo.
4. Pedido de produção: costuma levar até 7 dias.

Estimativa: 4 a 6 semanas. Convide de 15 a 20 pessoas: quem sai antes não conta, e o Google avalia se os testadores usaram o app.

## Antes do primeiro envio

- [ ] Endereço definitivo do site em `apps/android/gradle.properties` (`tinpetHost`)
- [ ] `VITE_CONTACT_EMAIL` definido no build do site (contato público)
- [ ] Site e API publicados com esta versão
- [ ] Segredos `ANDROID_KEYSTORE_BASE64` e `ANDROID_KEYSTORE_PASSWORD` no GitHub (*Settings → Secrets and variables → Actions*)
- [ ] Cópia da pasta `TinPet-chaves` em lugar seguro
- [ ] Conta de moderação criada em produção (`UPDATE users SET role = 'ADMIN' ...`, ver docs/backlog.md)
- [ ] Conta exclusiva para a revisão do Google, sem 2FA e com senha que não esteja no GitHub
- [ ] Senha das contas de demonstração trocada em produção (a atual está no README público)

O pacote sai em *Actions → App Android → Run workflow → tinpet-aab*.

Depois do primeiro envio, copie em *Integridade do app → Assinatura de apps* o SHA-256 da **chave de assinatura do app** e acrescente em `apps/web/public/.well-known/assetlinks.json`. Sem isso o app abre com a barra de endereço do navegador.

## Ficha da loja

- **Nome:** TinPet
- **Categoria:** Social (não use Encontros: o match é entre pets)
- **Descrição curta:** Vizinhos do seu pet: passeios, eventos, vacinas e alerta de pet perdido.
- **Ícone, destaque e capturas:** pasta `arte/`

**Descrição completa:**

> O TinPet junta quem tem pet no mesmo bairro.
>
> • Alerta de pet perdido: tutores a até 10 km são avisados, e a plaquinha com QR ajuda quem encontrar.
> • Passeadores da vizinhança, com preço e dias combinados direto entre vocês.
> • Eventos, encontros e feiras de adoção por perto.
> • Carteira de vacinas, remédios e histórico de saúde, com lembretes.
> • Fotos, stories e conversa com outros tutores.
> • Pet shops da região com avaliações.
>
> Sua localização exata nunca aparece: os outros veem só a distância aproximada. Você pode bloquear, denunciar, baixar seus dados e excluir a conta quando quiser.
>
> Para maiores de 18 anos.

## Conteúdo do app: respostas

| Formulário | Resposta |
|---|---|
| Política de privacidade | `https://<site>/privacidade` |
| Exclusão de conta | `https://<site>/excluir-conta` |
| Acesso ao app | Todo ou parte do acesso é restrito; informe a conta de revisão e o texto abaixo |
| Anúncios | Sim (ofertas impulsionadas de lojas) |
| Público-alvo | Somente 18 anos ou mais |
| Padrões de segurança infantil | `https://<site>/seguranca-infantil`; há denúncia no app; informe o contato responsável |
| Apps de saúde | Não tem recursos de saúde humana (os registros são do animal) |
| Notícias | Não é um app de notícias (a seção é de dicas; confirme a definição no formulário) |
| Recursos financeiros | Nenhum |
| Governamental | Não |
| ID de publicidade | Não usa |
| Permissões sensíveis | Nenhuma no pacote (só notificações) |

**Instruções de acesso (em inglês):**

> Tap "Entrar", type the e-mail and password of the review account. No verification code is required. The server may take up to one minute to answer the first request. Reporting: flag icon on posts, comments, stories, events, reviews and messages. Blocking: user profile, "Bloquear". Account deletion: Configurações, "Excluir conta".

### Classificação indicativa (IARC)

Categoria social. Há interação entre usuários, conteúdo gerado por usuários e compartilhamento de localização (aproximada). Não há violência, sexo, drogas, apostas nem compra digital.

### Segurança dos dados

Dados criptografados em trânsito: sim. O usuário pode pedir exclusão: sim. Nada é vendido.

| Dado coletado | Obrigatório | Finalidade |
|---|---|---|
| Nome, e-mail, ID do usuário | Sim | Conta, funcionamento, segurança |
| Data de nascimento e outras informações do perfil | Nascimento sim; o resto não | Conta, conferir 18 anos |
| Telefone e endereço comercial | Só empresas | Funcionamento |
| Localização aproximada | Não | Funcionamento e ofertas da região |
| Localização precisa (avistamento, ~100 m) | Não | Funcionamento |
| Fotos | Não | Funcionamento |
| Mensagens no app | Não | Funcionamento |
| Conteúdo gerado pelo usuário e interações | Não | Funcionamento, personalização |
| ID do dispositivo (inscrição de push) | Não | Notificações |

Supabase, Render e Vercel são prestadores de serviço: no formulário isso não conta como compartilhamento. O que o próprio usuário publica para os outros também não.

## Perguntas do pedido de produção

Responda com fatos do teste. Anote durante os 14 dias: quantos testadores usaram, o que reclamaram e o que foi corrigido. Publique pelo menos uma atualização no período. Não use serviços de testadores pagos.

Roteiro para os testadores: criar conta, cadastrar um pet, publicar uma foto, curtir, confirmar presença num evento, registrar uma vacina, ativar notificações, denunciar um conteúdo e mandar a opinião pelo campo de feedback do teste na Play.
