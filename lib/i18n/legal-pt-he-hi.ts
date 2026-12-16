import type { LegalDocumentMap } from './legal-types';

export const LEGAL_PT: LegalDocumentMap = {
  'terms-of-service': {
    title: 'Termos de Uso',
    subtitle:
      'Os termos e condições vinculativos que regem o acesso e o uso do Tik Profiles Viewer em TikProfilesViewer.com.',
    summary:
      'Ao acessar ou usar o Tik Profiles Viewer, você concorda com estes Termos de Uso. Nosso serviço permite consultar perfis públicos e baixar mídias públicas para uso pessoal e não comercial.',
    metaDescription: 'Termos de Uso do Tik Profiles Viewer em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Aceitação dos Termos',
        blocks: [
          {
            kind: 'p',
            content:
              'Ao visitar ou usar TikProfilesViewer.com, você concorda com estes Termos de Uso, bem como com nossa Política de Privacidade, Política de Cookies, Uso Aceitável e Política de Direitos Autorais.',
          },
        ],
      },
      {
        heading: '2. Descrição do Serviço',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Visualização de avatares, nomes, biografias, seguidores, seguindo e curtidas públicas.',
              'Reprodução de vídeos curtos públicos sem login.',
              'Salvamento de vídeos HD (MP4), fotos de carrosséis (JPG) e faixas de áudio (MP3) para uso pessoal.',
              'Consulta pública de visualizações, curtidas, comentários e compartilhamentos no navegador.',
            ],
          },
          {
            kind: 'p',
            content:
              'Indexamos apenas informações já públicas na internet e nunca acessamos contas privadas ou conteúdo restrito.',
          },
        ],
      },
      {
        heading: '3. Uso Permitido e Não Comercial',
        blocks: [
          {
            kind: 'p',
            content:
              'Concedemos uma licença limitada, revogável e não exclusiva apenas para fins pessoais e lícitos, sem exploração comercial.',
          },
        ],
      },
      {
        heading: '4. Obrigações e Atividades Proibidas',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Não utilizar para fins ilícitos, fraudulentos ou de assédio.',
              'Não burlar limites técnicos ou controles de segurança.',
              'Não executar scrapers ou robôs automatizados em massa.',
              'Não monetizar obras protegidas sem autorização do titular.',
              'Não se passar por terceiros nem alegar vínculo com TikTok ou ByteDance.',
            ],
          },
        ],
      },
      {
        heading: '5. Propriedade Intelectual',
        blocks: [
          {
            kind: 'p',
            content:
              'Marcas e código próprios pertencem ao Tik Profiles Viewer. Conteúdos e marcas do TikTok pertencem aos respectivos criadores e à ByteDance Ltd.',
          },
        ],
      },
      {
        heading: '6. Redes e APIs de Terceiros',
        blocks: [
          {
            kind: 'p',
            content:
              'Obtemos dados de redes externas públicas sem controle direto sobre sua disponibilidade contínua.',
          },
        ],
      },
      {
        heading: '7. Isenção de Garantias',
        blocks: [
          {
            kind: 'p',
            content:
              'O serviço é fornecido "no estado em que se encontra" e "conforme disponibilidade", sem garantias expressas ou implícitas.',
          },
        ],
      },
      {
        heading: '8. Limitação de Responsabilidade',
        blocks: [
          {
            kind: 'p',
            content:
              'Na extensão permitida pela lei, o Tik Profiles Viewer não responde por danos indiretos, perda de dados ou prejuízos decorrentes do uso.',
          },
        ],
      },
      {
        heading: '9. Alterações do Serviço e dos Termos',
        blocks: [
          {
            kind: 'p',
            content:
              'Podemos modificar o serviço ou atualizar estes termos a qualquer momento; o uso contínuo representa aceitação.',
          },
        ],
      },
      {
        heading: '10. Lei Aplicável e Independência das Cláusulas',
        blocks: [
          {
            kind: 'p',
            content:
              'Se alguma disposição for considerada inválida, as demais permanecerão em pleno vigor.',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    title: 'Política de Privacidade',
    subtitle:
      'Como o Tik Profiles Viewer protege sua privacidade, trata registros técnicos e explica cookies de publicidade.',
    summary:
      'O Tik Profiles Viewer não pede cadastro, login nem dados pessoais. Processamos apenas registros técnicos temporários necessários para operar com segurança.',
    metaDescription: 'Leia a Política de Privacidade do Tik Profiles Viewer em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Visão Geral',
        blocks: [
          {
            kind: 'p',
            content:
              'TikProfilesViewer.com permite consultar perfis públicos do TikTok e baixar mídias públicas sem criar uma conta.',
          },
        ],
      },
      {
        heading: '2. Informações que Não Coletamos',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Não pedimos nome, endereço ou telefone.',
              'Nunca solicitamos usuário, senha ou tokens privados do TikTok.',
              'Não criamos perfis pessoais sobre suas buscas ou downloads.',
            ],
          },
        ],
      },
      {
        heading: '3. Registros Temporários e E-mails de Contato',
        blocks: [
          {
            kind: 'p',
            content:
              'Nossa infraestrutura gera logs técnicos temporários (endereço IP para controle de abuso, navegador, página e horário) removidos periodicamente. Se você nos enviar um e-mail, usamos seu endereço apenas para responder.',
          },
        ],
      },
      {
        heading: '4. Cookies e Armazenamento no Navegador',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Usamos LocalStorage para lembrar sua escolha de idioma. Leia também nossa ' },
              { type: 'link', text: 'Política de Cookies', href: '/cookie-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Google AdSense e Cookies de Anúncios',
        blocks: [
          {
            kind: 'p',
            content:
              'Para manter o serviço gratuito, podemos exibir anúncios via Google AdSense e parceiros aprovados conforme suas preferências de consentimento.',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'text', text: 'Desative anúncios personalizados em ' },
                { type: 'external', text: 'Configurações de anúncios do Google', href: 'https://adssettings.google.com' },
                { type: 'text', text: '.' },
              ],
              [
                { type: 'text', text: 'Gerencie cookies de terceiros em ' },
                { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '6. Redes de Mídia de Terceiros',
        blocks: [
          {
            kind: 'p',
            content:
              'Seu navegador carrega mídias públicas diretamente de redes CDN externas sem passar pelos nossos servidores.',
          },
        ],
      },
      {
        heading: '7. Retenção de Dados e Seus Direitos',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Acesso, correção ou exclusão de e-mails enviados ao suporte.',
              'Retirada de consentimento de cookies pelo navegador ou configurações do Google.',
              'Não vendemos dados pessoais.',
            ],
          },
        ],
      },
      {
        heading: '8. Crianças Menores de 13 Anos',
        blocks: [
          {
            kind: 'p',
            content:
              'Este site destina-se ao público geral e não coleta intencionalmente dados de menores de 13 anos.',
          },
        ],
      },
      {
        heading: '9. Dados do Operador',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'Operador', value: 'Equipe de Operações do Tik Profiles Viewer' },
              { label: 'E-mail oficial', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: 'Padrões', value: 'Normas internacionais de acesso público na internet' },
              { label: 'Vigência', value: 'Novembro de 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    title: 'Política de Cookies',
    subtitle:
      'Informações claras sobre como cookies e armazenamento local funcionam em TikProfilesViewer.com.',
    summary:
      'O Tik Profiles Viewer usa armazenamento básico do navegador para lembrar preferências e proteger o site. Se anúncios estiverem ativos, parceiros como o Google AdSense podem usar cookies conforme suas configurações.',
    metaDescription: 'Política de Cookies do Tik Profiles Viewer em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. O Que São Cookies e LocalStorage?',
        blocks: [
          {
            kind: 'p',
            content:
              'Cookies são pequenos arquivos de texto salvos pelo navegador. LocalStorage e SessionStorage guardam preferências no seu dispositivo sem criar conta.',
          },
        ],
      },
      {
        heading: '2. Categorias Utilizadas',
        blocks: [
          {
            kind: 'table',
            headers: ['Categoria', 'Finalidade', 'Retenção'],
            rows: [
              ['Estritamente necessários', 'Mantêm roteamento, segurança e sessões administrativas.', 'Sessão'],
              ['Preferências (LocalStorage)', 'Lembram seu idioma e opções de exibição no dispositivo.', 'Até serem limpos'],
              ['Análise', 'Medem desempenho e ajudam a corrigir erros técnicos.', 'Até 12 meses'],
              ['Publicidade (Google AdSense)', 'Auxiliam Google e parceiros na exibição e controle de anúncios.', 'Conforme regras do parceiro'],
            ],
          },
        ],
      },
      {
        heading: '3. Opções do Google AdSense',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Gerencie preferências em ' },
              { type: 'external', text: 'Google Ads Settings', href: 'https://adssettings.google.com' },
              { type: 'text', text: ' ou ' },
              { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '4. Controle no Navegador',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Google Chrome: Configurações > Privacidade e segurança > Cookies de terceiros',
              'Apple Safari: Ajustes > Privacidade > Gerenciar Dados dos Sites',
              'Mozilla Firefox: Configurações > Privacidade e Segurança > Cookies e dados de sites',
              'Microsoft Edge: Configurações > Cookies e permissões de site',
            ],
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Veja também nossa ' },
              { type: 'link', text: 'Política de Privacidade', href: '/privacy-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Atualizações',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Dúvidas sobre cookies: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Aviso Legal Geral',
    subtitle:
      'Esclarecimento sobre precisão dos dados, estimativas e limitações de plataformas externas.',
    summary:
      'Todos os dados e métricas exibidos são obtidos de fontes públicas apenas para fins informativos, sem garantia de precisão em tempo real.',
    metaDescription: 'Aviso legal geral do Tik Profiles Viewer em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Fins Apenas Informativos',
        blocks: [
          {
            kind: 'p',
            content:
              'Os recursos do site têm caráter exclusivamente informativo, educacional e de arquivamento pessoal.',
          },
        ],
      },
      {
        heading: '2. Precisão de Dados Públicos',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Estatísticas podem estar em cache, arredondadas ou atrasadas.',
              'Contas privadas ou suspensas podem retornar dados vazios.',
              'Taxas de engajamento e ganhos estimados são cálculos aproximados.',
            ],
          },
        ],
      },
      {
        heading: '3. Não Afiliação ao TikTok',
        blocks: [
          {
            kind: 'p',
            content:
              'O Tik Profiles Viewer é uma ferramenta independente sem vínculo oficial com TikTok, ByteDance Ltd. ou Musical.ly.',
          },
        ],
      },
      {
        heading: '4. Responsabilidade por Conteúdo de Terceiros',
        blocks: [
          {
            kind: 'p',
            content:
              'Todos os direitos autorais permanecem com os criadores originais. Os usuários devem cumprir a legislação aplicável.',
          },
        ],
      },
      {
        heading: '5. Uso por Sua Conta e Risco',
        blocks: [
          {
            kind: 'p',
            content:
              'O serviço é oferecido "como está", sem garantia de disponibilidade ininterrupta.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    title: 'Informações Legais',
    subtitle:
      'Identificação do provedor, responsabilidade editorial e canais oficiais de TikProfilesViewer.com.',
    summary:
      'Aviso legal oficial do Tik Profiles Viewer com informações sobre o serviço, hospedagem e contatos.',
    metaDescription: 'Informações legais do Tik Profiles Viewer em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Identificação do Serviço',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'Serviço', value: 'Tik Profiles Viewer' },
              { label: 'Domínio oficial', value: { type: 'external', text: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' } },
              { label: 'Natureza', value: 'Utilitário web gratuito para visualização de perfis públicos.' },
              { label: 'Suporte', value: { type: 'email', email: 'support@tikprofilesviewer.com' } },
              { label: 'Jurídico e DMCA', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
            ],
          },
        ],
      },
      {
        heading: '2. Hospedagem Técnica',
        blocks: [
          {
            kind: 'p',
            content:
              'Implantado em infraestrutura cloud distribuída e redes CDN segundo padrões internacionais de segurança.',
          },
        ],
      },
      {
        heading: '3. Responsabilidade Editorial',
        blocks: [
          {
            kind: 'p',
            content:
              'O site exibe sob demanda informações públicas de terceiros; os criadores originais mantêm responsabilidade integral por suas publicações.',
          },
        ],
      },
      {
        heading: '4. Contatos',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: 'Suporte: ' }, { type: 'code', text: 'support@tikprofilesviewer.com' }],
              [{ type: 'strong', text: 'Copyright e DMCA: ' }, { type: 'code', text: 'legal@tikprofilesviewer.com' }],
              [
                { type: 'strong', text: 'Remoção de conteúdo: ' },
                { type: 'text', text: 'via nossa ' },
                { type: 'link', text: 'Política de Remoção de Conteúdo', href: '/content-removal-policy' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    title: 'Política de Direitos Autorais e DMCA',
    subtitle:
      'Princípios de propriedade intelectual e procedimento oficial para notificações DMCA.',
    summary:
      'Respeitamos direitos autorais e não hospedamos arquivos de mídia em nossos servidores. Siga o procedimento DMCA abaixo para pedidos de remoção.',
    metaDescription: 'Política de Direitos Autorais e DMCA em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Declaração de Princípio',
        blocks: [
          {
            kind: 'p',
            content:
              'Respondemos prontamente a notificações válidas de violação de direitos autorais em conformidade com a DMCA (17 U.S.C. 512) e tratados internacionais.',
          },
        ],
      },
      {
        heading: '2. Sem Hospedagem de Arquivos',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Operamos como índice automatizado e player no navegador.',
              'Não armazenamos vídeos, músicas ou fotos em nossos servidores.',
              'Ao excluir ou tornar privado no TikTok, o conteúdo deixa de ficar acessível.',
            ],
          },
        ],
      },
      {
        heading: '3. Requisitos da Notificação DMCA',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Envie sua notificação escrita para ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ' contendo:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'Assinatura física ou eletrônica da pessoa autorizada.',
              'Identificação da obra protegida.',
              'URLs específicas em TikProfilesViewer.com ou TikTok.',
              'Dados de contato (nome, endereço, telefone e e-mail).',
              'Declaração de boa-fé quanto à falta de autorização.',
              'Declaração sob pena de perjúrio sobre veracidade e autorização.',
            ],
          },
        ],
      },
      {
        heading: '4. Prazos de Resposta',
        blocks: [
          {
            kind: 'p',
            content:
              'Solicitações válidas são analisadas em 24 a 48 horas úteis com bloqueio das URLs no índice e confirmação escrita.',
          },
        ],
      },
      {
        heading: '5. Agente Designado',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'Agente', value: 'Copyright & IP Compliance Officer' },
              { label: 'E-mail', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: 'Assunto', value: { type: 'code', text: '[DMCA Notice] - Copyright Claim - <Title/URL>' } },
            ],
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    title: 'Declaração de Independência do TikTok',
    subtitle:
      'Divulgação clara sobre nossa autonomia operacional e ausência de vínculo com ByteDance ou TikTok.',
    summary:
      'O Tik Profiles Viewer é um site independente e não pertence, não é patrocinado nem autorizado pela TikTok Inc. ou ByteDance Ltd.',
    metaDescription: 'Declaração de independência em relação ao TikTok e ByteDance em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Declaração Formal',
        blocks: [
          {
            kind: 'p',
            content:
              'TikProfilesViewer.com é operado por desenvolvedores independentes sem ligação societária com TikTok Inc., ByteDance Ltd. ou Musical.ly.',
          },
        ],
      },
      {
        heading: '2. Titularidade das Marcas',
        blocks: [
          {
            kind: 'p',
            content:
              'A marca "TikTok" pertence exclusivamente à ByteDance Ltd.; seu uso nominativo apenas descreve a plataforma pública consultada.',
          },
        ],
      },
      {
        heading: '3. Canais Oficiais do TikTok',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: 'Site oficial: ' }, { type: 'code', text: 'https://www.tiktok.com' }],
              [{ type: 'strong', text: 'Sala de imprensa: ' }, { type: 'code', text: 'https://newsroom.tiktok.com' }],
              [{ type: 'strong', text: 'Suporte: ' }, { type: 'code', text: 'https://support.tiktok.com' }],
            ],
          },
        ],
      },
      {
        heading: '4. Contato',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Dúvidas jurídicas: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    title: 'Política de Conteúdo Público',
    subtitle: 'Como acessamos e exibimos apenas dados públicos de redes sociais.',
    summary:
      'Interagimos exclusivamente com conteúdos tornados públicos pelos criadores na internet aberta e nunca contornamos contas privadas.',
    metaDescription: 'Política de conteúdo público em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Disponibilidade Pública',
        blocks: [
          {
            kind: 'p',
            content:
              'Quando um criador define sua conta como Pública, suas postagens ficam acessíveis sem login; nossa ferramenta apenas lê esses dados públicos.',
          },
        ],
      },
      {
        heading: '2. Limites de Acesso',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Contas privadas nunca são acessadas nem descriptografadas.',
              'Conteúdos excluídos deixam de ficar disponíveis após expiração do cache.',
              'Mensagens diretas e posts restritos não são acessíveis.',
              'Não burlamos DRM nem controles de autenticação.',
            ],
          },
        ],
      },
      {
        heading: '3. Respeito à Privacidade do Criador',
        blocks: [
          {
            kind: 'ol',
            items: [
              'Altere sua conta para Privada no app oficial do TikTok.',
              [
                { type: 'text', text: 'Ou envie um pedido de exclusão pela ' },
                { type: 'link', text: 'Política de Remoção de Conteúdo', href: '/content-removal-policy' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Contato',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Contato: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    title: 'Política de Revisão e Remoção de Conteúdo',
    subtitle: 'Procedimento simples para criadores e titulares solicitarem exclusão de perfis ou vídeos.',
    summary:
      'Oferecemos um canal transparente para solicitar a exclusão de perfis ou identificadores de vídeo dos resultados de busca em Tik Profiles Viewer.',
    metaDescription: 'Política de remoção de conteúdo em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Compromisso Justo',
        blocks: [
          {
            kind: 'p',
            content:
              'Respeitamos pedidos legítimos de criadores para impedir a exibição de seus perfis públicos em nossa ferramenta.',
          },
        ],
      },
      {
        heading: '2. Motivos Válidos',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Exclusão solicitada pelo titular do perfil.',
              [
                { type: 'text', text: 'Violação de direitos autorais conforme nossa ' },
                { type: 'link', text: 'Política de Direitos Autorais e DMCA', href: '/copyright-policy' },
                { type: 'text', text: '.' },
              ],
              'Privacidade e segurança (menores ou dados pessoais sensíveis).',
              'Ordens judiciais ou regulatórias.',
            ],
          },
        ],
      },
      {
        heading: '3. Como Solicitar',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Escreva para ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ' informando:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'Seu nome de usuário (@usuario) ou URLs específicas.',
              'Comprovação de titularidade.',
              'Motivo do pedido.',
              'Nome completo e e-mail para confirmação.',
            ],
          },
        ],
      },
      {
        heading: '4. Prazo de Processamento',
        blocks: [
          {
            kind: 'p',
            content:
              'Pedidos verificados são processados em 24 a 48 horas úteis com bloqueio interno do identificador.',
          },
        ],
      },
      {
        heading: '5. Aviso Técnico',
        blocks: [
          {
            kind: 'p',
            content:
              'A remoção em TikProfilesViewer.com não exclui arquivos da plataforma original do TikTok.',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    title: 'Política de Uso Aceitável',
    subtitle: 'Regras de conduta e práticas técnicas proibidas aos visitantes de TikProfilesViewer.com.',
    summary:
      'O site destina-se ao uso pacífico e legal. Assédio, scraping automatizado e ataques DoS são proibidos.',
    metaDescription: 'Política de uso aceitável em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Finalidade e Alcance',
        blocks: [
          {
            kind: 'p',
            content: 'Aplica-se a todos os usuários, scripts e conexões com nossa aplicação.',
          },
        ],
      },
      {
        heading: '2. Condutas Proibidas',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Assédio, perseguição, ameaças ou doxing.',
              'Falsidade ideológica ou fraude.',
              'Discurso de ódio ou incitação à violência.',
              'Exploração de menores (tolerância zero e denúncia imediata).',
            ],
          },
        ],
      },
      {
        heading: '3. Práticas Técnicas Proibidas',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Scraping automatizado em massa sem autorização.',
              'Ataques DoS/DDoS ou sobrecarga intencional.',
              'Exploração de vulnerabilidades.',
              'Engenharia reversa do servidor.',
              'Fraude publicitária ou tráfego artificial.',
            ],
          },
        ],
      },
      {
        heading: '4. Fiscalização',
        blocks: [
          {
            kind: 'p',
            content:
              'Utilizamos firewall WAF e limites de requisição e podemos bloquear IPs infratores sem aviso prévio.',
          },
        ],
      },
      {
        heading: '5. Denunciar Abusos',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Relate violações para ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'security-policy': {
    title: 'Política de Segurança',
    subtitle: 'Padrões técnicos, criptografia e controles adotados para proteger plataforma e visitantes.',
    summary:
      'Priorizamos a segurança com criptografia HTTPS/TLS, proteção DDoS na borda e ausência de armazenamento de dados pessoais.',
    metaDescription: 'Política de Segurança do Tik Profiles Viewer em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Visão Geral',
        blocks: [
          {
            kind: 'p',
            content: 'Combinamos criptografia de transporte, defesa perimetral e armazenamento mínimo.',
          },
        ],
      },
      {
        heading: '2. Criptografia (HTTPS/TLS)',
        blocks: [
          {
            kind: 'p',
            content: 'Toda comunicação utiliza TLS com HSTS obrigatório contra interceptação.',
          },
        ],
      },
      {
        heading: '3. Proteção Cloud e Anti-DDoS',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Mitigação de ataques DDoS na borda.',
              'Firewall de aplicação web (WAF).',
              'Limitação de taxa contra abusos automatizados.',
            ],
          },
        ],
      },
      {
        heading: '4. Superfície Mínima',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Sem bancos de contas ou senhas de visitantes.',
              'Sem armazenamento de dados financeiros.',
              'Preferências mantidas apenas localmente no navegador.',
            ],
          },
        ],
      },
      {
        heading: '5. Atualizações Contínuas',
        blocks: [
          {
            kind: 'p',
            content: 'Dependências e correções de segurança são revisadas periodicamente.',
          },
        ],
      },
      {
        heading: '6. Divulgação Responsável',
        blocks: [
          {
            kind: 'ol',
            items: [
              [{ type: 'text', text: 'Envie para ' }, { type: 'strong', text: 'legal@tikprofilesviewer.com' }, { type: 'text', text: ' com assunto ' }, { type: 'code', text: '[Security Vulnerability Report]' }],
              'Informe passos reproduzíveis.',
              'Aguarde prazo razoável para correção antes da divulgação.',
              'Não altere dados de terceiros nem interrompa o serviço.',
            ],
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    title: 'Política de Disponibilidade do Serviço',
    subtitle: 'Objetivos de disponibilidade, manutenção programada e dependências externas.',
    summary:
      'Buscamos disponibilidade contínua 24 horas por dia, mas limitações de redes externas podem causar interrupções temporárias.',
    metaDescription: 'Política de disponibilidade em TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Objetivos de Disponibilidade',
        blocks: [
          {
            kind: 'p',
            content:
              'Utilizamos nuvem distribuída para alta disponibilidade, sem SLA contratual por ser um serviço gratuito.',
          },
        ],
      },
      {
        heading: '2. Dependências Externas',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Mudanças técnicas em plataformas externas podem afetar temporariamente a leitura de mídia.',
              'Limites de tráfego em horários de pico podem gerar atrasos.',
              'Restrições regionais da origem podem limitar certas contas.',
            ],
          },
        ],
      },
      {
        heading: '3. Manutenção Programada',
        blocks: [
          {
            kind: 'p',
            content: 'Atualizações são planejadas para reduzir qualquer indisponibilidade.',
          },
        ],
      },
      {
        heading: '4. Força Maior',
        blocks: [
          {
            kind: 'p',
            content: 'Não nos responsabilizamos por falhas de operadoras, provedores cloud ou força maior.',
          },
        ],
      },
      {
        heading: '5. Suporte',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Confira a grafia do usuário e se a conta é pública.',
              'Aguarde instantes e tente novamente em caso de limite temporário.',
              [{ type: 'text', text: 'Se persistir, contate ' }, { type: 'strong', text: 'support@tikprofilesviewer.com' }, { type: 'text', text: '.' }],
            ],
          },
        ],
      },
    ],
  },
};

export const LEGAL_HE: LegalDocumentMap = {
  'terms-of-service': {
    title: 'תנאי שימוש',
    subtitle: 'התנאים והכללים המחייבים החלים על הגישה והשימוש ב-Tik Profiles Viewer באתר TikProfilesViewer.com.',
    summary:
      'בעצם הגישה או השימוש ב-Tik Profiles Viewer, הנך מסכים לתנאים אלה. השירות מאפשר צפייה בפרופילים ציבוריים והורדת מדיה ציבורית לשימוש אישי ולא מסחרי.',
    metaDescription: 'תנאי השימוש של Tik Profiles Viewer באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. קבלת התנאים',
        blocks: [
          {
            kind: 'p',
            content:
              'בביקור או בשימוש באתר TikProfilesViewer.com הנך מאשר שקראת והסכמת לתנאי שימוש אלה, למדיניות הפרטיות, למדיניות העוגיות, למדיניות השימוש ההוגן ולמדיניות זכויות היוצרים.',
          },
        ],
      },
      {
        heading: '2. תיאור השירות',
        blocks: [
          {
            kind: 'ul',
            items: [
              'צפייה בתמונות פרופיל ציבוריות, שמות תצוגה, ביוגרפיה, עוקבים ולייקים.',
              'ניגון סרטונים ציבוריים קצרים ללא התחברות לחשבון.',
              'שמירת קובצי MP4 באיכות HD, תמונות JPG ושמע MP3 לשימוש אישי.',
              'הצגת מדדי צפיות, לייקים, תגובות ושיתופים בדפדפן.',
            ],
          },
          {
            kind: 'p',
            content: 'השירות ניגש למידע ציבורי גלוי בלבד ואינו מאפשר גישה לחשבונות פרטיים.',
          },
        ],
      },
      {
        heading: '3. שימוש אישי ולא מסחרי',
        blocks: [
          {
            kind: 'p',
            content: 'ניתן רישיון מוגבל, שאינו בלעדי וניתן לביטול, לשימוש אישי וחוקי בלבד ללא הפצה מסחרית.',
          },
        ],
      },
      {
        heading: '4. פעילויות אסורות',
        blocks: [
          {
            kind: 'ul',
            items: [
              'שימוש בלתי חוקי, הונאה או הטרדה.',
              'עקיפת מגבלות טכניות או מנגנוני אבטחה.',
              'הפעלת בוטים או גירוד מידע אוטומטי המוני.',
              'הפצה או הפקת רווח מתוכן מוגן ללא רשות.',
              'התחזות או טענה לקשר רשמי עם TikTok או ByteDance.',
            ],
          },
        ],
      },
      {
        heading: '5. קניין רוחני',
        blocks: [
          {
            kind: 'p',
            content: 'קוד האתר והעיצוב שייכים ל-Tik Profiles Viewer; סימני TikTok והסרטונים שייכים ליוצריהם ול-ByteDance Ltd.',
          },
        ],
      },
      {
        heading: '6. רשתות צד שלישי',
        blocks: [
          {
            kind: 'p',
            content: 'השירות שואב מידע ציבורי מרשתות חיצוניות ואין לנו שליטה על זמינותן.',
          },
        ],
      },
      {
        heading: '7. היעדר אחריות',
        blocks: [
          {
            kind: 'p',
            content: 'השירות מסופק כפי שהוא ("AS IS") ללא התחייבות לזמינות רציפה או היעדר תקלות.',
          },
        ],
      },
      {
        heading: '8. הגבלת חבות',
        blocks: [
          {
            kind: 'p',
            content: 'במידה המרבית המותרת בחוק, מפעילי האתר לא יישאו באחריות לנזקים עקיפים או אובדן מידע.',
          },
        ],
      },
      {
        heading: '9. שינויים בתנאים',
        blocks: [
          {
            kind: 'p',
            content: 'אנו רשאים לעדכן תנאים אלה מעת לעת; המשך השימוש מהווה הסכמה.',
          },
        ],
      },
      {
        heading: '10. הפרדת סעיפים',
        blocks: [
          {
            kind: 'p',
            content: 'אם סעיף כלשהו יימצא בלתי תקף, יתר התנאים יישארו בתוקף מלא.',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    title: 'מדיניות פרטיות',
    subtitle: 'כיצד Tik Profiles Viewer מגן על פרטיותך, מטפל ביומני שרת ומסביר עוגיות פרסום.',
    summary:
      'האתר אינו מבקש הרשמה, התחברות או פרטים אישיים. אנו מעבדים רק יומני אבטחה זמניים הדרושים לתפעול תקין.',
    metaDescription: 'מדיניות הפרטיות של Tik Profiles Viewer באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. סקירה כללית',
        blocks: [
          {
            kind: 'p',
            content: 'TikProfilesViewer.com מאפשר לצפות בפרופילים ציבוריים ולהוריד מדיה ציבורית ללא יצירת חשבון.',
          },
        ],
      },
      {
        heading: '2. מידע שאיננו אוספים',
        blocks: [
          {
            kind: 'ul',
            items: [
              'איננו מבקשים שם, כתובת או טלפון.',
              'לעולם איננו מבקשים סיסמה או פרטי התחברות לטיקטוק.',
              'איננו שומרים היסטוריית חיפושים אישית.',
            ],
          },
        ],
      },
      {
        heading: '3. יומני שרת זמניים ואימייל',
        blocks: [
          {
            kind: 'p',
            content:
              'השרתים יוצרים יומנים טכניים קצרי טווח (כתובת IP להגבלת קצב, דפדפן, נתיב ושעה) הנמחקים במחזוריות. פניות אימייל משמשות למענה לפנייתך בלבד.',
          },
        ],
      },
      {
        heading: '4. עוגיות ואחסון דפדפן',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'אנו משתמשים ב-LocalStorage לשמירת השפה שבחרת. ראה גם ' },
              { type: 'link', text: 'מדיניות עוגיות', href: '/cookie-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Google AdSense ועוגיות פרסום',
        blocks: [
          {
            kind: 'p',
            content: 'כדי לשמור על השירות חינמי, ייתכן שיוצגו מודעות דרך Google AdSense בהתאם להעדפות ההסכמה שלך.',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'text', text: 'ניתן לבטל התאמה אישית דרך ' },
                { type: 'external', text: 'הגדרות המודעות של Google', href: 'https://adssettings.google.com' },
                { type: 'text', text: '.' },
              ],
              [
                { type: 'text', text: 'או לנהל עוגיות צד שלישי באתר ' },
                { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '6. רשתות מדיה חיצוניות',
        blocks: [
          {
            kind: 'p',
            content: 'הדפדפן טוען וידאו וקבצים ישירות משרתי CDN חיצוניים מבלי לעבור דרך שרתינו.',
          },
        ],
      },
      {
        heading: '7. שמירת מידע וזכויותיך',
        blocks: [
          {
            kind: 'ul',
            items: [
              'בקשת גישה, תיקון או מחיקה של תכתובות אימייל.',
              'משיכת הסכמה דרך הדפדפן או הגדרות Google.',
              'איננו מוכרים מידע אישי.',
            ],
          },
        ],
      },
      {
        heading: '8. ילדים מתחת לגיל 13',
        blocks: [
          {
            kind: 'p',
            content: 'האתר אינו מיועד לילדים מתחת לגיל 13 ואינו אוסף מהם מידע ביודעין.',
          },
        ],
      },
      {
        heading: '9. פרטי המפעיל',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'מפעיל', value: 'צוות התפעול של Tik Profiles Viewer' },
              { label: 'דוא״ל רשמי', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: 'תקנים', value: 'תקני גישה ציבורית בינלאומיים' },
              { label: 'תאריך תוקף', value: 'נובמבר 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    title: 'מדיניות עוגיות',
    subtitle: 'מידע ברור על אופן הפעולה של עוגיות ואחסון דפדפן ב-TikProfilesViewer.com.',
    summary:
      'האתר משתמש באחסון דפדפן בסיסי להעדפות ולאבטחה. כאשר מוצגות מודעות, שותפים כגון Google AdSense עשויים להציב עוגיות לפי בחירתך.',
    metaDescription: 'מדיניות העוגיות של Tik Profiles Viewer באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. מהן עוגיות ו-LocalStorage?',
        blocks: [
          {
            kind: 'p',
            content: 'עוגיות הן קובצי טקסט קטנים בדפדפן. LocalStorage ו-SessionStorage שומרים העדפות במכשירך ללא יצירת חשבון.',
          },
        ],
      },
      {
        heading: '2. קטגוריות בשימוש',
        blocks: [
          {
            kind: 'table',
            headers: ['קטגוריה', 'מטרה', 'שמירה'],
            rows: [
              ['חיוניות', 'תפעול ניתוב, בדיקות אבטחה והפעלות ניהול מאומתות.', 'משך ההפעלה'],
              ['העדפות (LocalStorage)', 'זוכרות שפה והגדרות תצוגה במכשירך.', 'עד מחיקה'],
              ['אנליטיקה', 'מדידת מהירות ותיקון תקלות טכניות.', 'עד 12 חודשים'],
              ['פרסום (Google AdSense)', 'הצגת מודעות והגבלת חזרות.', 'לפי כללי השותף'],
            ],
          },
        ],
      },
      {
        heading: '3. אפשרויות Google AdSense',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'ניתן לנהל העדפות ב-' },
              { type: 'external', text: 'Google Ads Settings', href: 'https://adssettings.google.com' },
              { type: 'text', text: ' או ב-' },
              { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '4. שליטה בדפדפן',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Google Chrome: הגדרות > פרטיות ואבטחה > קובצי Cookie',
              'Apple Safari: הגדרות > פרטיות > ניהול נתוני אתרים',
              'Mozilla Firefox: הגדרות > פרטיות ואבטחה > עוגיות ונתוני אתרים',
              'Microsoft Edge: הגדרות > עוגיות והרשאות אתר',
            ],
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'קרא גם את ' },
              { type: 'link', text: 'מדיניות הפרטיות', href: '/privacy-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. עדכונים',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'לפניות בנושא עוגיות: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  disclaimer: {
    title: 'כתב ויתור כללי',
    subtitle: 'הבהרה משפטית בנוגע לדיוק נתונים, הערכות ומגבלות פלטפורמות צד שלישי.',
    summary:
      'כל נתוני הפרופילים והמדדים נמשכים ממקורות ציבוריים לצורכי מידע בלבד ללא התחייבות לדיוק בזמן אמת.',
    metaDescription: 'כתב ויתור כללי של Tik Profiles Viewer באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. למטרות מידע בלבד',
        blocks: [
          {
            kind: 'p',
            content: 'המידע והכלים באתר נועדו למידע כללי, לימוד וארכוב אישי בלבד.',
          },
        ],
      },
      {
        heading: '2. דיוק מידע ציבורי',
        blocks: [
          {
            kind: 'ul',
            items: [
              'נתונים עשויים להיות מושמרים במטמון או מעוגלים.',
              'חשבונות פרטיים או מושעים עשויים להחזיר תוצאות ריקות.',
              'מחשבוני הכנסות ומעורבות מציגים אומדנים מתמטיים בלבד.',
            ],
          },
        ],
      },
      {
        heading: '3. היעדר קשר לטיקטוק',
        blocks: [
          {
            kind: 'p',
            content: 'האתר פועל באופן עצמאי ואינו קשור ל-TikTok, ByteDance Ltd. או Musical.ly.',
          },
        ],
      },
      {
        heading: '4. תוכן צד שלישי',
        blocks: [
          {
            kind: 'p',
            content: 'כל זכויות היוצרים שייכות ליוצרים המקוריים ועל המשתמש לכבד את החוק.',
          },
        ],
      },
      {
        heading: '5. שימוש על אחריותך',
        blocks: [
          {
            kind: 'p',
            content: 'השירות ניתן כפי שהוא ללא אחריות לזמינות רציפה.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    title: 'הודעה משפטית',
    subtitle: 'זיהוי מפעיל השירות, אחריות עריכה ודרכי יצירת קשר רשמיות עבור TikProfilesViewer.com.',
    summary: 'הודעה משפטית רשמית המפרטת את מהות השירות, האחסון הטכני וכתובות הקשר.',
    metaDescription: 'הודעה משפטית של Tik Profiles Viewer באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. פרטי השירות',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'שם השירות', value: 'Tik Profiles Viewer' },
              { label: 'דומיין רשמי', value: { type: 'external', text: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' } },
              { label: 'מהות השירות', value: 'כלי חינמי לצפייה במידע ציבורי ברשתות חברתיות.' },
              { label: 'תמיכה', value: { type: 'email', email: 'support@tikprofilesviewer.com' } },
              { label: 'משפטי ו-DMCA', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
            ],
          },
        ],
      },
      {
        heading: '2. תשתית ואחסון',
        blocks: [
          {
            kind: 'p',
            content: 'פועל על גבי תשתית ענן מבוזרת ורשתות הפצת תוכן.',
          },
        ],
      },
      {
        heading: '3. אחריות לתוכן',
        blocks: [
          {
            kind: 'p',
            content: 'האתר מציג מידע ציבורי לפי דרישה; האחריות לתכנים חלה על מפרסמיהם המקוריים.',
          },
        ],
      },
      {
        heading: '4. יצירת קשר',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: 'פניות כלליות: ' }, { type: 'code', text: 'support@tikprofilesviewer.com' }],
              [{ type: 'strong', text: 'זכויות יוצרים ו-DMCA: ' }, { type: 'code', text: 'legal@tikprofilesviewer.com' }],
              [
                { type: 'strong', text: 'בקשות הסרה: ' },
                { type: 'text', text: 'באמצעות ' },
                { type: 'link', text: 'מדיניות הסרת התוכן', href: '/content-removal-policy' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    title: 'מדיניות זכויות יוצרים ו-DMCA',
    subtitle: 'עקרונות קניין רוחני ונהלים רשמיים להגשת הודעות הפרה.',
    summary:
      'אנו מכבדים זכויות יוצרים ואיננו מאחסנים קובצי מדיה בשרתינו. להסרת קישורים מהאינדקס פעל לפי נוהל ה-DMCA להלן.',
    metaDescription: 'מדיניות זכויות יוצרים ו-DMCA באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. עיקרון מנחה',
        blocks: [
          {
            kind: 'p',
            content: 'אנו מטפלים בהודעות הפרה תקפות בהתאם לחוק ה-DMCA ולאמנות בינלאומיות.',
          },
        ],
      },
      {
        heading: '2. ללא אחסון קבצים',
        blocks: [
          {
            kind: 'ul',
            items: [
              'האתר משמש כאינדקס ונגן צד-לקוח.',
              'איננו שומרים סרטונים, תמונות או קובצי שמע בשרתינו.',
              'עם מחיקת תוכן בטיקטוק הגישה אליו נפסקת עם פקיעת המטמון.',
            ],
          },
        ],
      },
      {
        heading: '3. דרישות הודעת DMCA',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'שלח הודעה כתובה אל ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ' הכוללת:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'חתימה פיזית או אלקטרונית של בעל הזכות או נציגו.',
              'תיאור ברור של היצירה המוגנת.',
              'כתובות URL מדויקות באתרנו או בטיקטוק.',
              'פרטי קשר מלאים.',
              'הצהרת תום לב על היעדר הרשאה.',
              'הצהרת דיוק וסמכות תחת אזהרה.',
            ],
          },
        ],
      },
      {
        heading: '4. זמני טיפול',
        blocks: [
          {
            kind: 'p',
            content: 'פניות תקפות נבדקות תוך 24 עד 48 שעות עסקים.',
          },
        ],
      },
      {
        heading: '5. נציג זכויות יוצרים',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'נציג', value: 'Copyright & IP Compliance Officer' },
              { label: 'דוא״ל', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: 'נושא הודעה', value: { type: 'code', text: '[DMCA Notice] - Copyright Claim - <Title/URL>' } },
            ],
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    title: 'הצהרת עצמאות מטיקטוק',
    subtitle: 'גילוי נאות ברור לגבי פעילות עצמאית וללא שיוך ל-ByteDance או TikTok.',
    summary:
      'Tik Profiles Viewer הוא שירות עצמאי לחלוטין ואינו בבעלות, באישור או בחסות TikTok Inc. או ByteDance Ltd.',
    metaDescription: 'הצהרת עצמאות מטיקטוק ומ-ByteDance באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. הצהרת עצמאות',
        blocks: [
          {
            kind: 'p',
            content: 'TikProfilesViewer.com מופעל עצמאית וללא קשר תאגידי ל-TikTok Inc., ByteDance Ltd. או Musical.ly.',
          },
        ],
      },
      {
        heading: '2. סימני מסחר',
        blocks: [
          {
            kind: 'p',
            content: 'השם "TikTok" שייך בלעדית ל-ByteDance Ltd. ומשמש לזיהוי הפלטפורמה הציבורית המוצגת בלבד.',
          },
        ],
      },
      {
        heading: '3. ערוצים רשמיים של טיקטוק',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: 'אתר רשמי: ' }, { type: 'code', text: 'https://www.tiktok.com' }],
              [{ type: 'strong', text: 'חדר חדשות: ' }, { type: 'code', text: 'https://newsroom.tiktok.com' }],
              [{ type: 'strong', text: 'תמיכה: ' }, { type: 'code', text: 'https://support.tiktok.com' }],
            ],
          },
        ],
      },
      {
        heading: '4. יצירת קשר',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'פניות אל: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    title: 'מדיניות תוכן ציבורי',
    subtitle: 'כיצד האתר ניגש ומציג רק מידע ציבורי גלוי.',
    summary:
      'אנו פועלים מול תוכן שפורסם לציבור הרחב בלבד ואיננו עוקפים חשבונות פרטיים או מנגנוני הגנה.',
    metaDescription: 'מדיניות התוכן הציבורי באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. עיקרון הגישה הציבורית',
        blocks: [
          {
            kind: 'p',
            content: 'כאשר חשבון מוגדר כציבורי, דפדפנים יכולים לקרוא את הפרסומים הפומביים ללא התחברות.',
          },
        ],
      },
      {
        heading: '2. מגבלות גישה',
        blocks: [
          {
            kind: 'ul',
            items: [
              'חשבונות פרטיים אינם נגישים לעולם.',
              'תוכן שנמחק הופך לבלתי זמין עם רענון המטמון.',
              'הודעות פרטיות ופוסטים לחברים בלבד אינם נגישים.',
              'איננו עוקפים DRM או אימות.',
            ],
          },
        ],
      },
      {
        heading: '3. כיבוד בחירת היוצר',
        blocks: [
          {
            kind: 'ol',
            items: [
              'העבר את החשבון למצב פרטי באפליקציית טיקטוק הרשמית.',
              [
                { type: 'text', text: 'או הגש בקשת הסרה דרך ' },
                { type: 'link', text: 'מדיניות הסרת התוכן', href: '/content-removal-policy' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. קשר',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'שאלות: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    title: 'מדיניות בדיקה והסרת תוכן',
    subtitle: 'נהלים פשוטים עבור יוצרים ובעלי זכויות המבקשים החרגה מהחיפוש.',
    summary:
      'אנו מאפשרים ליוצרים ולאנשים פרטיים לבקש החרגת פרופיל או מזהי וידאו מתוצאות החיפוש באתר.',
    metaDescription: 'מדיניות הסרת תוכן באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. מחויבות להסרה הוגנת',
        blocks: [
          {
            kind: 'p',
            content: 'אנו מכבדים בקשות לגיטימיות של יוצרים השואפים להסיר את הפרופיל שלהם מתוצאות האתר.',
          },
        ],
      },
      {
        heading: '2. עילות קבילות',
        blocks: [
          {
            kind: 'ul',
            items: [
              'החרגת פרופיל לבקשת בעליו.',
              [
                { type: 'text', text: 'הפרת זכויות יוצרים לפי ' },
                { type: 'link', text: 'מדיניות DMCA', href: '/copyright-policy' },
                { type: 'text', text: '.' },
              ],
              'שיקולי פרטיות ובטיחות (קטינים או מידע אישי רגיש).',
              'צווים שיפוטיים מחייבים.',
            ],
          },
        ],
      },
      {
        heading: '3. הגשת בקשה',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'שלח פנייה ל-' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ' בצירוף:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'שם משתמש (@username) או כתובות URL.',
              'אימות בעלות על החשבון.',
              'הסבר קצר לסיבת הבקשה.',
              'שם מלא ודוא״ל לאישור.',
            ],
          },
        ],
      },
      {
        heading: '4. זמן טיפול',
        blocks: [
          {
            kind: 'p',
            content: 'בקשות מאומתות מטופלות בדרך כלל תוך 24 עד 48 שעות עסקים.',
          },
        ],
      },
      {
        heading: '5. הבהרה טכנית',
        blocks: [
          {
            kind: 'p',
            content: 'חסימה ב-TikProfilesViewer.com אינה מוחקת תוכן מטיקטוק עצמה; למחיקה מלאה יש לפעול בתוך טיקטוק.',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    title: 'מדיניות שימוש הוגן',
    subtitle: 'כללי התנהגות ופעולות טכניות אסורות באתר TikProfilesViewer.com.',
    summary:
      'האתר מיועד לשימוש חוקי ומכבד. הטרדה, גירוד אוטומטי והתקפות DoS אסורים בהחלט.',
    metaDescription: 'מדיניות שימוש הוגן באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. מטרה ותחולה',
        blocks: [
          {
            kind: 'p',
            content: 'חלה על כל המשתמשים, הסקריפטים והחיבורים למערכת.',
          },
        ],
      },
      {
        heading: '2. התנהגות אסורה',
        blocks: [
          {
            kind: 'ul',
            items: [
              'הטרדה, מעקב, איומים או חשיפת פרטים אישיים.',
              'התחזות והטעיה.',
              'הפצת דברי שטנה ואלימות.',
              'כל פגיעה בקטינים (אפס סובלנות ודיווח מיידי).',
            ],
          },
        ],
      },
      {
        heading: '3. פעילות טכנית אסורה',
        blocks: [
          {
            kind: 'ul',
            items: [
              'גירוד נתונים המוני ללא אישור בכתב.',
              'התקפות DoS/DDoS ובדיקות עומס פוגעניות.',
              'סריקת פרצות ועקיפת בקרות אבטחה.',
              'הנדסה לאחור של קוד צד שרת.',
              'הונאת מודעות ותנועת בוטים.',
            ],
          },
        ],
      },
      {
        heading: '4. אכיפה',
        blocks: [
          {
            kind: 'p',
            content: 'אנו מפעילים חומת אש WAF והגבלות קצב ושומרים זכות לחסום כתובות IP מפרות.',
          },
        ],
      },
      {
        heading: '5. דיווח על הפרות',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'פניות אל ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'security-policy': {
    title: 'מדיניות אבטחה',
    subtitle: 'תקנים טכניים, הצפנה ובקרות להגנה על המערכת והמשתמשים.',
    summary:
      'אנו מגינים על השירות באמצעות הצפנת HTTPS/TLS, הגנת DDoS בענן ומינימום שמירת מידע.',
    metaDescription: 'מדיניות האבטחה של Tik Profiles Viewer באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. סקירת אבטחה',
        blocks: [
          {
            kind: 'p',
            content: 'הגישה משלבת הצפנת תעבורה, הגנת היקף ואי-אחסון מידע אישי.',
          },
        ],
      },
      {
        heading: '2. הצפנת תעבורה (HTTPS/TLS)',
        blocks: [
          {
            kind: 'p',
            content: 'כל התעבורה מוצפנת באמצעות TLS ואכיפת HSTS.',
          },
        ],
      },
      {
        heading: '3. הגנת ענן ו-DDoS',
        blocks: [
          {
            kind: 'ul',
            items: [
              'בלימת התקפות DDoS בשכבת הקצה.',
              'חומת אש WAF ליישומי רשת.',
              'הגבלת קצב בקשות נגד ניצול אוטומטי.',
            ],
          },
        ],
      },
      {
        heading: '4. משטח תקיפה מזערי',
        blocks: [
          {
            kind: 'ul',
            items: [
              'אין מסד נתונים של סיסמאות מבקרים.',
              'אין שמירת פרטי תשלום.',
              'העדפות נשמרות בדפדפן המקומי בלבד.',
            ],
          },
        ],
      },
      {
        heading: '5. עדכונים שוטפים',
        blocks: [
          {
            kind: 'p',
            content: 'חבילות ותיקוני אבטחה נבדקים ומעודכנים באופן שוטף.',
          },
        ],
      },
      {
        heading: '6. גילוי אחראי',
        blocks: [
          {
            kind: 'ol',
            items: [
              [{ type: 'text', text: 'שלח ממצאים אל ' }, { type: 'strong', text: 'legal@tikprofilesviewer.com' }, { type: 'text', text: ' בנושא ' }, { type: 'code', text: '[Security Vulnerability Report]' }],
              'צרף שלבי שחזור ברורים.',
              'אפשר זמן סביר לתיקון לפני פרסום.',
              'אל תשנה מידע של אחרים ואל תשבש את השירות.',
            ],
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    title: 'מדיניות זמינות השירות',
    subtitle: 'יעדי זמינות, תחזוקה מתוכננת ותלות ברשתות חיצוניות.',
    summary:
      'אנו שואפים לזמינות סביב השעון, אולם עקב תלות ברשתות חיצוניות ייתכנו הפרעות או הגבלות קצב זמניות.',
    metaDescription: 'מדיניות זמינות השירות באתר TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. יעדי זמינות',
        blocks: [
          {
            kind: 'p',
            content: 'השירות רץ בענן מבוזר לשמירה על יציבות מרבית, ללא התחייבות SLA חוזית.',
          },
        ],
      },
      {
        heading: '2. גורמים חיצוניים',
        blocks: [
          {
            kind: 'ul',
            items: [
              'שינויים טכניים בפלטפורמות חיצוניות עשויים להשפיע זמנית.',
              'מגבלות תעבורה בשעות עומס עלולות לגרום לעיכובים.',
              'תכנים מסוימים עשויים להיות מוגבלים אזורית במקור.',
            ],
          },
        ],
      },
      {
        heading: '3. תחזוקה מתוכננת',
        blocks: [
          {
            kind: 'p',
            content: 'עדכונים מבוצעים תוך שאיפה למזעור השבתה.',
          },
        ],
      },
      {
        heading: '4. כוח עליון',
        blocks: [
          {
            kind: 'p',
            content: 'אין אחריות לתקלות ספקי תקשורת, תשתיות ענן או כוח עליון.',
          },
        ],
      },
      {
        heading: '5. תמיכה',
        blocks: [
          {
            kind: 'ul',
            items: [
              'ודא איות נכון ושהחשבון ציבורי.',
              'המתן רגע ונסה שוב במקרה של עומס זמני.',
              [{ type: 'text', text: 'אם התקלה נמשכת פנה אל ' }, { type: 'strong', text: 'support@tikprofilesviewer.com' }, { type: 'text', text: '.' }],
            ],
          },
        ],
      },
    ],
  },
};

export const LEGAL_HI: LegalDocumentMap = {
  'terms-of-service': {
    title: 'सेवा की शर्तें',
    subtitle: 'TikProfilesViewer.com पर Tik Profiles Viewer के उपयोग को नियंत्रित करने वाले नियम और शर्तें।',
    summary:
      'Tik Profiles Viewer का उपयोग करके आप इन सेवा की शर्तों से सहमत होते हैं। हमारी सेवा केवल व्यक्तिगत और गैर-व्यावसायिक उपयोग के लिए पब्लिक प्रोफाइल देखने और पब्लिक मीडिया सेव करने की अनुमति देती है।',
    metaDescription: 'TikProfilesViewer.com पर Tik Profiles Viewer की सेवा की शर्तें।',
    sections: [
      {
        heading: '1. शर्तों की स्वीकृति',
        blocks: [
          {
            kind: 'p',
            content:
              'TikProfilesViewer.com का उपयोग करने पर आप इन शर्तों, गोपनीयता नीति, कुकी नीति, स्वीकार्य उपयोग नीति और कॉपीराइट नीति से सहमत होते हैं।',
          },
        ],
      },
      {
        heading: '2. सेवा का विवरण',
        blocks: [
          {
            kind: 'ul',
            items: [
              'पब्लिक प्रोफाइल अवतार, नाम, बायो, फॉलोअर्स और कुल लाइक्स देखना।',
              'बिना लॉगिन के पब्लिक शॉर्ट वीडियो चलाना।',
              'व्यक्तिगत उपयोग के लिए HD वीडियो (MP4), फोटो (JPG) और ऑडियो (MP3) सेव करना।',
              'ब्राउज़र में पब्लिक व्यूज, लाइक्स, कमेंट्स और शेयर देखना।',
            ],
          },
          {
            kind: 'p',
            content: 'यह सेवा केवल पब्लिक जानकारी दिखाती है और प्राइवेट अकाउंट तक पहुँच नहीं देती।',
          },
        ],
      },
      {
        heading: '3. अनुमत और गैर-व्यावसायिक उपयोग',
        blocks: [
          {
            kind: 'p',
            content: 'आपको केवल व्यक्तिगत, वैध और गैर-व्यावसायिक उपयोग का सीमित लाइसेंस दिया जाता है।',
          },
        ],
      },
      {
        heading: '4. निषिद्ध गतिविधियां',
        blocks: [
          {
            kind: 'ul',
            items: [
              'अवैध, धोखाधड़ी या उत्पीड़न वाले उद्देश्यों के लिए उपयोग।',
              'तकनीकी सीमाओं या सुरक्षा नियंत्रणों को बायपास करने का प्रयास।',
              'ऑटोमेटेड बॉट्स या बड़े पैमाने पर स्क्रैपिंग चलाना।',
              'बिना अनुमति कॉपीराइट सामग्री का व्यावसायिक वितरण।',
              'TikTok या ByteDance से आधिकारिक संबंध का झूठा दावा करना।',
            ],
          },
        ],
      },
      {
        heading: '5. बौद्धिक संपदा',
        blocks: [
          {
            kind: 'p',
            content: 'वेबसाइट का कोड व ब्रांड Tik Profiles Viewer का है; TikTok चिह्न व वीडियो उनके मूल निर्माताओं और ByteDance Ltd. के हैं।',
          },
        ],
      },
      {
        heading: '6. तृतीय-पक्ष नेटवर्क',
        blocks: [
          {
            kind: 'p',
            content: 'बाहरी पब्लिक नेटवर्क की उपलब्धता या बदलावों पर हमारा सीधा नियंत्रण नहीं है।',
          },
        ],
      },
      {
        heading: '7. वारंटी का अस्वीकरण',
        blocks: [
          {
            kind: 'p',
            content: 'सेवा बिना किसी स्पष्ट या निहित वारंटी के "जैसी है" और "उपलब्धता के आधार पर" प्रदान की जाती है।',
          },
        ],
      },
      {
        heading: '8. दायित्व की सीमा',
        blocks: [
          {
            kind: 'p',
            content: 'कानून द्वारा अनुमत सीमा तक संचालक अप्रत्यक्ष हानि या डेटा हानि के लिए उत्तरदायी नहीं होंगे।',
          },
        ],
      },
      {
        heading: '9. सेवा और शर्तों में संशोधन',
        blocks: [
          {
            kind: 'p',
            content: 'हम कभी भी सेवा या शर्तें अपडेट कर सकते हैं; निरंतर उपयोग आपकी स्वीकृति माना जाएगा।',
          },
        ],
      },
      {
        heading: '10. पृथक्करणीयता',
        blocks: [
          {
            kind: 'p',
            content: 'यदि कोई प्रावधान अमान्य पाया जाता है, तो शेष शर्तें पूर्ण रूप से प्रभावी रहेंगी।',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    title: 'गोपनीयता नीति',
    subtitle: 'Tik Profiles Viewer आपकी गोपनीयता की रक्षा कैसे करता है, सर्वर लॉग कैसे संभालता है और विज्ञापन कुकीज़ क्या हैं।',
    summary:
      'Tik Profiles Viewer साइन-अप, लॉगिन या व्यक्तिगत जानकारी नहीं मांगता। हम केवल साइट को सुरक्षित रखने के लिए अस्थायी तकनीकी लॉग प्रोसेस करते हैं।',
    metaDescription: 'TikProfilesViewer.com पर Tik Profiles Viewer की गोपनीयता नीति पढ़ें।',
    sections: [
      {
        heading: '1. परिचय',
        blocks: [
          {
            kind: 'p',
            content: 'TikProfilesViewer.com पर कोई भी व्यक्ति बिना अकाउंट बनाए पब्लिक प्रोफाइल देख सकता है।',
          },
        ],
      },
      {
        heading: '2. जानकारी जो हम एकत्र नहीं करते',
        blocks: [
          {
            kind: 'ul',
            items: [
              'हम नाम, पता या फोन नंबर नहीं मांगते।',
              'हम कभी आपका TikTok पासवर्ड या टोकन नहीं मांगते।',
              'हम आपकी खोज या डाउनलोड का व्यक्तिगत प्रोफाइल नहीं बनाते।',
            ],
          },
        ],
      },
      {
        heading: '3. अस्थायी सर्वर लॉग और ईमेल',
        blocks: [
          {
            kind: 'p',
            content:
              'सुरक्षा के लिए सर्वर अस्थायी तकनीकी लॉग (दुरुपयोग रोकने हेतु IP, ब्राउज़र, पृष्ठ व समय) बनाते हैं जिन्हें नियमित हटा दिया जाता है। ईमेल करने पर हम आपका पता केवल उत्तर देने के लिए उपयोग करते हैं।',
          },
        ],
      },
      {
        heading: '4. कुकीज़ और ब्राउज़र स्टोरेज',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'भाषा पसंद याद रखने के लिए ब्राउज़र LocalStorage का उपयोग होता है। विवरण देखें: ' },
              { type: 'link', text: 'कुकी नीति', href: '/cookie-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Google AdSense और विज्ञापन कुकीज़',
        blocks: [
          {
            kind: 'p',
            content: 'सेवा मुफ्त रखने के लिए Google AdSense और स्वीकृत साझेदार आपकी सहमति के अनुसार विज्ञापन दिखा सकते हैं।',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'text', text: 'आप ' },
                { type: 'external', text: 'Google Ads Settings', href: 'https://adssettings.google.com' },
                { type: 'text', text: ' से पर्सनलाइज्ड विज्ञापन बंद कर सकते हैं।' },
              ],
              [
                { type: 'text', text: 'या ' },
                { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
                { type: 'text', text: ' पर विकल्प प्रबंधित करें।' },
              ],
            ],
          },
        ],
      },
      {
        heading: '6. तृतीय-पक्ष मीडिया नेटवर्क',
        blocks: [
          {
            kind: 'p',
            content: 'वीडियो और फ़ाइलें हमारे सर्वर से गुज़रे बिना सीधे बाहरी CDN से आपके ब्राउज़र में लोड होती हैं।',
          },
        ],
      },
      {
        heading: '7. डेटा प्रतिधारण और आपके अधिकार',
        blocks: [
          {
            kind: 'ul',
            items: [
              'सपोर्ट को भेजे गए ईमेल तक पहुँच, सुधार या हटाने का अनुरोध।',
              'ब्राउज़र या Google सेटिंग्स से सहमति वापस लेने का अधिकार।',
              'हम व्यक्तिगत जानकारी नहीं बेचते।',
            ],
          },
        ],
      },
      {
        heading: '8. 13 वर्ष से कम आयु के बच्चे',
        blocks: [
          {
            kind: 'p',
            content: 'यह साइट 13 वर्ष से कम आयु के बच्चों के लिए नहीं है और जानबूझकर उनका डेटा एकत्र नहीं करती।',
          },
        ],
      },
      {
        heading: '9. संचालक विवरण',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'संचालक', value: 'Tik Profiles Viewer Operations Team' },
              { label: 'आधिकारिक ईमेल', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: 'मानक', value: 'अंतरराष्ट्रीय वेब और पब्लिक एक्सेस मानक' },
              { label: 'प्रभावी तिथि', value: 'नवंबर 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    title: 'कुकी नीति',
    subtitle: 'TikProfilesViewer.com पर कुकीज़ और ब्राउज़र स्टोरेज कैसे काम करते हैं और उन्हें कैसे नियंत्रित करें।',
    summary:
      'यह साइट प्राथमिकताएं सहेजने और सुरक्षा के लिए बुनियादी ब्राउज़र स्टोरेज उपयोग करती है। विज्ञापन सक्रिय होने पर Google AdSense जैसे साझेदार कुकीज़ रख सकते हैं।',
    metaDescription: 'TikProfilesViewer.com पर कुकी नीति।',
    sections: [
      {
        heading: '1. कुकीज़ और लोकल स्टोरेज क्या हैं?',
        blocks: [
          {
            kind: 'p',
            content: 'कुकीज़ ब्राउज़र में सहेजी गई छोटी टेक्स्ट फ़ाइलें हैं। LocalStorage बिना अकाउंट बनाए आपकी सेटिंग डिवाइस में सहेजता है।',
          },
        ],
      },
      {
        heading: '2. उपयोग की जाने वाली श्रेणियां',
        blocks: [
          {
            kind: 'table',
            headers: ['श्रेणी', 'उद्देश्य', 'अवधि'],
            rows: [
              ['अत्यंत आवश्यक', 'पेज रूटिंग, सुरक्षा जांच और एडमिन सत्र चलाए रखना।', 'सत्र'],
              ['प्राथमिकताएं (LocalStorage)', 'चुनी गई भाषा व डिस्प्ले सेटिंग डिवाइस पर याद रखना।', 'हटाने तक'],
              ['एनालिटिक्स', 'पेज गति मापना और तकनीकी त्रुटियां ठीक करना।', '12 माह तक'],
              ['विज्ञापन (Google AdSense)', 'विज्ञापन दिखाने और दोहराव सीमित करने में सहायता।', 'साझेदार नियमों अनुसार'],
            ],
          },
        ],
      },
      {
        heading: '3. Google AdSense विज्ञापन विकल्प',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'प्राथमिकताएं बदलें: ' },
              { type: 'external', text: 'Google Ads Settings', href: 'https://adssettings.google.com' },
              { type: 'text', text: ' या ' },
              { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '4. ब्राउज़र से नियंत्रण',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Google Chrome: Settings > Privacy and security > Third-party cookies',
              'Apple Safari: Settings > Privacy > Manage Website Data',
              'Mozilla Firefox: Settings > Privacy & Security > Cookies and Site Data',
              'Microsoft Edge: Settings > Cookies and site permissions',
            ],
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'अधिक जानकारी के लिए देखें: ' },
              { type: 'link', text: 'गोपनीयता नीति', href: '/privacy-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. नीति अपडेट',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'किसी प्रश्न के लिए संपर्क करें: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  disclaimer: {
    title: 'सामान्य अस्वीकरण',
    subtitle: 'डेटा सटीकता, अनुमानित आंकड़ों और बाहरी प्लेटफॉर्म सीमाओं के संबंध में स्पष्टीकरण।',
    summary:
      'प्रदर्शित सभी प्रोफाइल आंकड़े केवल सूचना के उद्देश्य से पब्लिक स्रोतों से लिए जाते हैं; रीयल-टाइम सटीकता की गारंटी नहीं है।',
    metaDescription: 'TikProfilesViewer.com पर सामान्य अस्वीकरण।',
    sections: [
      {
        heading: '1. केवल सूचनात्मक उद्देश्य',
        blocks: [
          {
            kind: 'p',
            content: 'वेबसाइट के उपकरण सामान्य जानकारी, शिक्षा और व्यक्तिगत संग्रह के लिए हैं।',
          },
        ],
      },
      {
        heading: '2. पब्लिक डेटा की सटीकता',
        blocks: [
          {
            kind: 'ul',
            items: [
              'आंकड़े कैश किए हुए, गोल किए हुए या थोड़े विलंबित हो सकते हैं।',
              'प्राइवेट या निलंबित अकाउंट खाली परिणाम दे सकते हैं।',
              'कैलकुलेटर के नतीजे केवल अनुमानित गणना हैं।',
            ],
          },
        ],
      },
      {
        heading: '3. गैर-संबद्धता',
        blocks: [
          {
            kind: 'p',
            content: 'Tik Profiles Viewer स्वतंत्र है और TikTok, ByteDance Ltd. या Musical.ly से जुड़ा नहीं है।',
          },
        ],
      },
      {
        heading: '4. तृतीय-पक्ष सामग्री',
        blocks: [
          {
            kind: 'p',
            content: 'सभी वीडियो, फोटो और ऑडियो के अधिकार उनके मूल स्वामियों के पास सुरक्षित हैं।',
          },
        ],
      },
      {
        heading: '5. अपने जोखिम पर उपयोग',
        blocks: [
          {
            kind: 'p',
            content: 'सेवा बिना किसी निरंतर उपलब्धता गारंटी के "जैसी है" आधार पर दी जाती है।',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    title: 'कानूनी सूचना',
    subtitle: 'TikProfilesViewer.com के लिए सेवा पहचान, संपादकीय उत्तरदायित्व और संपर्क विवरण।',
    summary: 'सेवा के स्वरूप, क्लाउड होस्टिंग और कानूनी संपर्क चैनलों का आधिकारिक विवरण।',
    metaDescription: 'TikProfilesViewer.com पर कानूनी सूचना।',
    sections: [
      {
        heading: '1. सेवा प्रदाता पहचान',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'सेवा नाम', value: 'Tik Profiles Viewer' },
              { label: 'आधिकारिक डोमेन', value: { type: 'external', text: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' } },
              { label: 'स्वरूप', value: 'पब्लिक सोशल मीडिया प्रोफाइल देखने का मुफ्त वेब टूल।' },
              { label: 'सपोर्ट ईमेल', value: { type: 'email', email: 'support@tikprofilesviewer.com' } },
              { label: 'कानूनी व DMCA', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
            ],
          },
        ],
      },
      {
        heading: '2. तकनीकी होस्टिंग',
        blocks: [
          {
            kind: 'p',
            content: 'वितरित क्लाउड सर्वर और कंटेंट डिलीवरी नेटवर्क (CDN) पर संचालित।',
          },
        ],
      },
      {
        heading: '3. सामग्री जिम्मेदारी',
        blocks: [
          {
            kind: 'p',
            content: 'यह टूल उपयोगकर्ता के अनुरोध पर केवल पब्लिक जानकारी दिखाता है; मूल क्रिएटर अपनी पोस्ट के लिए स्वयं जिम्मेदार हैं।',
          },
        ],
      },
      {
        heading: '4. संपर्क प्रक्रिया',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: 'सामान्य सहायता: ' }, { type: 'code', text: 'support@tikprofilesviewer.com' }],
              [{ type: 'strong', text: 'कॉपीराइट व DMCA: ' }, { type: 'code', text: 'legal@tikprofilesviewer.com' }],
              [
                { type: 'strong', text: 'सामग्री हटाने के अनुरोध: ' },
                { type: 'text', text: 'हमारी ' },
                { type: 'link', text: 'सामग्री हटाने की नीति', href: '/content-removal-policy' },
                { type: 'text', text: ' के माध्यम से।' },
              ],
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    title: 'कॉपीराइट और DMCA नीति',
    subtitle: 'बौद्धिक संपदा सिद्धांत और DMCA नोटिस भेजने की औपचारिक प्रक्रिया।',
    summary:
      'हम कॉपीराइट का सम्मान करते हैं और अपने सर्वर पर मीडिया फ़ाइलें होस्ट नहीं करते। इंडेक्स से हटाने के लिए नीचे दिया DMCA तरीका अपनाएं।',
    metaDescription: 'TikProfilesViewer.com पर कॉपीराइट और DMCA नीति।',
    sections: [
      {
        heading: '1. मूल सिद्धांत',
        blocks: [
          {
            kind: 'p',
            content: 'हम DMCA (17 U.S.C. 512) और अंतरराष्ट्रीय संधियों के तहत वैध कॉपीराइट नोटिस पर तुरंत कार्रवाई करते हैं।',
          },
        ],
      },
      {
        heading: '2. कोई फ़ाइल होस्टिंग नहीं',
        blocks: [
          {
            kind: 'ul',
            items: [
              'यह वेबसाइट स्वचालित इंडेक्स और क्लाइंट-साइड प्लेयर के रूप में काम करती है।',
              'हम अपने सर्वर पर कोई वीडियो, ऑडियो या फोटो स्थायी रूप से संग्रहीत नहीं करते।',
              'TikTok से हटने या प्राइवेट होने पर सामग्री स्वयं अनुपलब्ध हो जाती है।',
            ],
          },
        ],
      },
      {
        heading: '3. DMCA नोटिस की आवश्यकताएं',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'लिखित नोटिस ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ' पर भेजें और शामिल करें:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'अधिकृत व्यक्ति का भौतिक या इलेक्ट्रॉनिक हस्ताक्षर।',
              'कॉपीराइट कृति का स्पष्ट विवरण।',
              'TikProfilesViewer.com या TikTok पर सटीक URL।',
              'नाम, पता, फोन व ईमेल सहित संपर्क विवरण।',
              'सद्भाव कथन कि उपयोग अधिकृत नहीं है।',
              'सटीकता व अधिकार की शपथपूर्ण पुष्टि।',
            ],
          },
        ],
      },
      {
        heading: '4. प्रोसेसिंग समय',
        blocks: [
          {
            kind: 'p',
            content: 'वैध अनुरोध 24 से 48 कार्य घंटों में समीक्षित और इंडेक्स से ब्लॉक किए जाते हैं।',
          },
        ],
      },
      {
        heading: '5. नामित कॉपीराइट एजेंट',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'एजेंट', value: 'Copyright & IP Compliance Officer' },
              { label: 'ईमेल', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: 'विषय पंक्ति', value: { type: 'code', text: '[DMCA Notice] - Copyright Claim - <Title/URL>' } },
            ],
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    title: 'TikTok स्वतंत्रता अस्वीकरण',
    subtitle: 'ByteDance या TikTok से किसी भी कॉर्पोरेट जुड़ाव न होने का स्पष्ट प्रकटीकरण।',
    summary:
      'Tik Profiles Viewer पूरी तरह स्वतंत्र वेबसाइट है और TikTok Inc. या ByteDance Ltd. से संबद्ध, अधिकृत या प्रायोजित नहीं है।',
    metaDescription: 'TikProfilesViewer.com पर TikTok स्वतंत्रता अस्वीकरण।',
    sections: [
      {
        heading: '1. स्वतंत्रता का बयान',
        blocks: [
          {
            kind: 'p',
            content: 'TikProfilesViewer.com स्वतंत्र डेवलपर्स द्वारा संचालित है और इसका TikTok Inc., ByteDance Ltd. या Musical.ly से कोई संबंध नहीं है।',
          },
        ],
      },
      {
        heading: '2. ट्रेडमार्क स्वामित्व',
        blocks: [
          {
            kind: 'p',
            content: '"TikTok" ट्रेडमार्क ByteDance Ltd. के स्वामित्व में है और यहाँ केवल वर्णनात्मक पहचान हेतु उपयोग किया गया है।',
          },
        ],
      },
      {
        heading: '3. आधिकारिक TikTok चैनल',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: 'आधिकारिक साइट: ' }, { type: 'code', text: 'https://www.tiktok.com' }],
              [{ type: 'strong', text: 'न्यूज़रूम: ' }, { type: 'code', text: 'https://newsroom.tiktok.com' }],
              [{ type: 'strong', text: 'सहायता: ' }, { type: 'code', text: 'https://support.tiktok.com' }],
            ],
          },
        ],
      },
      {
        heading: '4. संपर्क',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'प्रश्नों के लिए: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    title: 'पब्लिक कंटेंट नीति',
    subtitle: 'Tik Profiles Viewer केवल सार्वजनिक सोशल मीडिया डेटा कैसे दिखाता है।',
    summary:
      'हम केवल उस सामग्री के साथ काम करते हैं जिसे क्रिएटर्स ने खुले इंटरनेट पर पब्लिक किया है और प्राइवेट अकाउंट कभी बायपास नहीं करते।',
    metaDescription: 'TikProfilesViewer.com पर पब्लिक कंटेंट नीति।',
    sections: [
      {
        heading: '1. सार्वजनिक उपलब्धता सिद्धांत',
        blocks: [
          {
            kind: 'p',
            content: 'जब कोई क्रिएटर अकाउंट को Public रखता है तो ब्राउज़र बिना लॉगिन उसकी सामग्री देख सकते हैं; हमारा टूल यही पब्लिक डेटा पढ़ता है।',
          },
        ],
      },
      {
        heading: '2. सख्त सीमाएं',
        blocks: [
          {
            kind: 'ul',
            items: [
              'प्राइवेट अकाउंट कभी एक्सेस नहीं किए जाते।',
              'हटाई गई सामग्री कैश समाप्त होने पर दिखनी बंद हो जाती है।',
              'डायरेक्ट संदेश और सीमित पोस्ट अनुपलब्ध रहते हैं।',
              'कोई DRM या लॉगिन नियंत्रण बायपास नहीं किया जाता।',
            ],
          },
        ],
      },
      {
        heading: '3. क्रिएटर गोपनीयता सम्मान',
        blocks: [
          {
            kind: 'ol',
            items: [
              'आधिकारिक TikTok ऐप में अपना अकाउंट Private करें।',
              [
                { type: 'text', text: 'या हमारी ' },
                { type: 'link', text: 'सामग्री हटाने की नीति', href: '/content-removal-policy' },
                { type: 'text', text: ' के माध्यम से प्रोफाइल ब्लॉक करने का अनुरोध भेजें।' },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. संपर्क',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'ईमेल: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    title: 'सामग्री समीक्षा और हटाने की नीति',
    subtitle: 'क्रिएटर्स और अधिकार धारकों के लिए प्रोफाइल या सामग्री हटाने के स्पष्ट नियम।',
    summary:
      'हम क्रिएटर्स को Tik Profiles Viewer खोज परिणामों से अपना प्रोफाइल या वीडियो पहचानकर्ता हटाने का पारदर्शी तरीका प्रदान करते हैं।',
    metaDescription: 'TikProfilesViewer.com पर सामग्री हटाने की नीति।',
    sections: [
      {
        heading: '1. निष्पक्ष निष्कासन प्रतिबद्धता',
        blocks: [
          {
            kind: 'p',
            content: 'हम पब्लिक क्रिएटर्स के वैध प्रोफाइल बहिष्करण अनुरोधों का सम्मान करते हैं।',
          },
        ],
      },
      {
        heading: '2. वैध आधार',
        blocks: [
          {
            kind: 'ul',
            items: [
              'अकाउंट स्वामी द्वारा प्रोफाइल बहिष्करण अनुरोध।',
              [
                { type: 'text', text: 'हमारी ' },
                { type: 'link', text: 'कॉपीराइट व DMCA नीति', href: '/copyright-policy' },
                { type: 'text', text: ' के तहत कॉपीराइट दावा।' },
              ],
              'गोपनीयता या सुरक्षा चिंताएं (नाबालिग या संवेदनशील निजी डेटा)।',
              'न्यायालय या नियामक के औपचारिक आदेश।',
            ],
          },
        ],
      },
      {
        heading: '3. अनुरोध कैसे भेजें',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'कृपया ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ' पर भेजें:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'TikTok यूज़रनेम (@username) या विशिष्ट URL।',
              'स्वामित्व का प्रमाण।',
              'अनुरोध का संक्षिप्त कारण।',
              'पुष्टि हेतु आपका नाम और ईमेल।',
            ],
          },
        ],
      },
      {
        heading: '4. प्रोसेसिंग समय',
        blocks: [
          {
            kind: 'p',
            content: 'सत्यापित अनुरोध सामान्यतः 24 से 48 कार्य घंटों में ब्लॉकलिस्ट में जोड़ दिए जाते हैं।',
          },
        ],
      },
      {
        heading: '5. महत्वपूर्ण तकनीकी स्पष्टीकरण',
        blocks: [
          {
            kind: 'p',
            content: 'यहाँ प्रोफाइल हटाने से TikTok के मूल प्लेटफॉर्म से वीडियो नहीं हटता; स्थायी हटाने के लिए TikTok पर ही बदलाव करें।',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    title: 'स्वीकार्य उपयोग नीति',
    subtitle: 'TikProfilesViewer.com पर सभी आगंतुकों के लिए आचरण और निषिद्ध तकनीकी नियम।',
    summary:
      'यह सेवा वैध और सम्मानजनक उपयोग के लिए है। उत्पीड़न, स्वचालित स्क्रैपिंग और DoS हमले सख्त वर्जित हैं।',
    metaDescription: 'TikProfilesViewer.com पर स्वीकार्य उपयोग नीति।',
    sections: [
      {
        heading: '1. उद्देश्य और दायरा',
        blocks: [
          {
            kind: 'p',
            content: 'यह नीति हमारे वेब ऐप और सर्वरों से जुड़ने वाले सभी उपयोगकर्ताओं और प्रणालियों पर लागू होती है।',
          },
        ],
      },
      {
        heading: '2. निषिद्ध व्यक्तिगत आचरण',
        blocks: [
          {
            kind: 'ul',
            items: [
              'उत्पीड़न, पीछा करना, धमकी या डॉक्सिंग।',
              'प्रतिरूपण और धोखाधड़ी।',
              'नफरत फैलाने वाली सामग्री या हिंसा को बढ़ावा।',
              'नाबालिगों का शोषण (शून्य सहनशीलता और तत्काल रिपोर्टिंग)।',
            ],
          },
        ],
      },
      {
        heading: '3. निषिद्ध तकनीकी गतिविधियां',
        blocks: [
          {
            kind: 'ul',
            items: [
              'बिना अनुमति बड़े पैमाने पर स्वचालित स्क्रैपिंग।',
              'DoS/DDoS हमले या अनुचित स्ट्रेस टेस्टिंग।',
              'सुरक्षा कमजोरियां खोजना या नियंत्रण तोड़ना।',
              'बैकएंड कोड की रिवर्स इंजीनियरिंग।',
              'विज्ञापन धोखाधड़ी या कृत्रिम बॉट ट्रैफिक।',
            ],
          },
        ],
      },
      {
        heading: '4. निगरानी और प्रवर्तन',
        blocks: [
          {
            kind: 'p',
            content: 'हम WAF और रेट-लिमिटिंग का उपयोग करते हैं तथा उल्लंघन करने वाले IP को ब्लॉक कर सकते हैं।',
          },
        ],
      },
      {
        heading: '5. दुरुपयोग की रिपोर्ट करें',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'कृपया ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ' पर सूचित करें।' },
            ],
          },
        ],
      },
    ],
  },

  'security-policy': {
    title: 'सुरक्षा नीति',
    subtitle: 'हमारे वेब प्लेटफॉर्म और उपयोगकर्ताओं की सुरक्षा के तकनीकी मानक व एन्क्रिप्शन प्रोटोकॉल।',
    summary:
      'हम आधुनिक HTTPS/TLS एन्क्रिप्शन, क्लाउड DDoS सुरक्षा और शून्य व्यक्तिगत डेटा संग्रहण के माध्यम से सुरक्षा सुनिश्चित करते हैं।',
    metaDescription: 'TikProfilesViewer.com पर सुरक्षा नीति।',
    sections: [
      {
        heading: '1. सुरक्षा अवलोकन',
        blocks: [
          {
            kind: 'p',
            content: 'हम ट्रांसपोर्ट एन्क्रिप्शन, एज सुरक्षा और न्यूनतम डेटा संग्रहण के सिद्धांतों का पालन करते हैं।',
          },
        ],
      },
      {
        heading: '2. ट्रांसपोर्ट एन्क्रिप्शन (HTTPS/TLS)',
        blocks: [
          {
            kind: 'p',
            content: 'सभी संचार HSTS के साथ आधुनिक TLS द्वारा सुरक्षित हैं।',
          },
        ],
      },
      {
        heading: '3. क्लाउड एज रक्षा और DDoS शमन',
        blocks: [
          {
            kind: 'ul',
            items: [
              'एज स्तर पर DDoS हमलों से सुरक्षा।',
              'वेब एप्लिकेशन फ़ायरवॉल (WAF) जांच।',
              'स्वचालित दुरुपयोग के विरुद्ध रेट लिमिटिंग।',
            ],
          },
        ],
      },
      {
        heading: '4. न्यूनतम आक्रमण सतह',
        blocks: [
          {
            kind: 'ul',
            items: [
              'आगंतुकों के पासवर्ड का कोई डेटाबेस नहीं।',
              'कोई भुगतान कार्ड विवरण संग्रहीत नहीं।',
              'सेटिंग्स केवल स्थानीय ब्राउज़र में सहेजी जाती हैं।',
            ],
          },
        ],
      },
      {
        heading: '5. निरंतर अपडेट',
        blocks: [
          {
            kind: 'p',
            content: 'सुरक्षा पैच और निर्भरताओं की नियमित समीक्षा की जाती है।',
          },
        ],
      },
      {
        heading: '6. जिम्मेदार कमजोरी प्रकटीकरण',
        blocks: [
          {
            kind: 'ol',
            items: [
              [{ type: 'text', text: 'रिपोर्ट ' }, { type: 'strong', text: 'legal@tikprofilesviewer.com' }, { type: 'text', text: ' पर भेजें, विषय: ' }, { type: 'code', text: '[Security Vulnerability Report]' }],
              'पुनरुत्पादन के स्पष्ट चरण दें।',
              'सार्वजनिक करने से पहले सुधार का उचित समय दें।',
              'अन्य उपयोगकर्ताओं का डेटा न बदलें और सेवा बाधित न करें।',
            ],
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    title: 'सेवा उपलब्धता नीति',
    subtitle: 'अपटाइम लक्ष्य, निर्धारित रखरखाव और बाहरी नेटवर्क निर्भरताओं की जानकारी।',
    summary:
      'हम चौबीसों घंटे भरोसेमंद सेवा देने का प्रयास करते हैं, पर बाहरी पब्लिक नेटवर्क पर निर्भरता के कारण अस्थायी व्यवधान हो सकते हैं।',
    metaDescription: 'TikProfilesViewer.com पर सेवा उपलब्धता नीति।',
    sections: [
      {
        heading: '1. उपलब्धता लक्ष्य',
        blocks: [
          {
            kind: 'p',
            content: 'हम उच्च उपलब्धता के लिए वितरित क्लाउड उपयोग करते हैं, लेकिन मुफ्त टूल होने से कोई बाध्यकारी SLA नहीं देते।',
          },
        ],
      },
      {
        heading: '2. बाहरी निर्भरताएं',
        blocks: [
          {
            kind: 'ul',
            items: [
              'तृतीय-पक्ष वेब बदलाव अस्थायी रूप से स्ट्रीम रिज़ॉल्व को प्रभावित कर सकते हैं।',
              'उच्च ट्रैफिक समय में बाहरी रेट लिमिट लग सकती है।',
              'कुछ अकाउंट मूल प्लेटफॉर्म द्वारा क्षेत्रीय रूप से सीमित हो सकते हैं।',
            ],
          },
        ],
      },
      {
        heading: '3. निर्धारित रखरखाव',
        blocks: [
          {
            kind: 'p',
            content: 'सिस्टम अपडेट कम प्रभाव और न्यूनतम डाउनटाइम के साथ किए जाते हैं।',
          },
        ],
      },
      {
        heading: '4. अप्रत्याशित घटनाएं',
        blocks: [
          {
            kind: 'p',
            content: 'टेलीकॉम विफलता, क्लाउड आउटेज या प्राकृतिक आपदा से हुए विलंब के लिए हम उत्तरदायी नहीं हैं।',
          },
        ],
      },
      {
        heading: '5. सहायता',
        blocks: [
          {
            kind: 'ul',
            items: [
              'यूज़रनेम की वर्तनी और अकाउंट का Public होना जांचें।',
              'अस्थायी व्यस्तता पर कुछ क्षण बाद पुनः प्रयास करें।',
              [{ type: 'text', text: 'समस्या बनी रहने पर ' }, { type: 'strong', text: 'support@tikprofilesviewer.com' }, { type: 'text', text: ' पर लिखें।' }],
            ],
          },
        ],
      },
    ],
  },
};