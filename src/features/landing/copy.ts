export type LocalizedText = {
	pt: string;
	en: string;
};

export const copy = {
	skip: {
		pt: 'Ir para o conteúdo',
		en: 'Skip to content',
	},
	localeLabel: {
		pt: 'Idioma',
		en: 'Language',
	},
	menuOpen: {
		pt: 'Abrir menu',
		en: 'Open menu',
	},
	menuClose: {
		pt: 'Fechar menu',
		en: 'Close menu',
	},
	navigation: [
		{ id: 'about', label: { pt: 'O podcast', en: 'The podcast' } },
		{ id: 'topics', label: { pt: 'Temas', en: 'Topics' } },
		{ id: 'hosts', label: { pt: 'Apresentadores', en: 'Hosts' } },
		{ id: 'episodes', label: { pt: 'Episódios', en: 'Episodes' } },
		{ id: 'guests', label: { pt: 'Participações', en: 'Guests' } },
		{ id: 'contact', label: { pt: 'Contato', en: 'Contact' } },
	],
	hero: {
		kicker: { pt: 'Outros Mundos | Podcast', en: 'Outros Mundos | Podcast' },
		title: {
			pt: 'Há sempre outro mundo para descobrir.',
			en: 'There is always another world to discover.',
		},
		lede: {
			pt: 'Conversas sobre pessoas, lugares, ideias e experiências que ampliam a forma como enxergamos o mundo.',
			en: 'Conversations about people, places, ideas, and experiences that broaden the way we see the world.',
		},
		primary: { pt: 'Conheça o podcast', en: 'Discover the podcast' },
		secondary: { pt: 'Explorar temas', en: 'Explore topics' },
		scroll: { pt: 'Continue explorando', en: 'Keep exploring' },
	},
	about: {
		eyebrow: { pt: 'O podcast', en: 'The podcast' },
		title: {
			pt: 'O mundo não cabe em uma única perspectiva.',
			en: 'The world cannot fit into a single perspective.',
		},
		lead: {
			pt: 'Toda história revela um lugar. Toda conversa abre uma possibilidade.',
			en: 'Every story reveals a place. Every conversation opens a possibility.',
		},
		paragraphs: [
			{
				pt: 'Outros Mundos é um podcast apresentado por pai e filho entre o Brasil e o Reino Unido. A partir de experiências em diferentes cidades, países e etapas da vida, conversamos sobre trabalho, migração, educação, cultura e as escolhas que abrem novos caminhos.',
				en: 'Outros Mundos is a podcast hosted by a father and son between Brazil and the United Kingdom. Drawing on experiences across different cities, countries, and stages of life, we talk about work, migration, education, culture, and the choices that open new paths.',
			},
			{
				pt: 'Cada episódio parte de uma pergunta concreta e reúne duas perspectivas geracionais. O objetivo não é oferecer fórmulas, mas trocar conhecimento com respeito, contexto e curiosidade — sem transformar a vida privada em espetáculo.',
				en: 'Each episode starts with a concrete question and brings together two generational perspectives. The aim is not to offer formulas, but to exchange knowledge with respect, context, and curiosity—without turning private life into a spectacle.',
			},
		],
		pillars: [
			{ pt: 'Experiência vivida', en: 'Lived experience', detail: { pt: 'Pontos de vista construídos em contextos diferentes.', en: 'Perspectives shaped by different contexts.' } },
			{ pt: 'Contexto', en: 'Context', detail: { pt: 'Histórias conectadas a trabalho, sociedade e lugar.', en: 'Stories connected to work, society, and place.' } },
			{ pt: 'Curiosidade', en: 'Curiosity', detail: { pt: 'Perguntas honestas, sem respostas prontas.', en: 'Honest questions, without ready-made answers.' } },
		],
	},
	topics: {
		eyebrow: { pt: 'O que nos move', en: 'What moves us' },
		title: {
			pt: 'Um mundo de assuntos. Infinitas possibilidades.',
			en: 'A world of subjects. Endless possibilities.',
		},
		body: {
			pt: 'Do sertão baiano às cidades globais, do cuidado social à tecnologia: nossos temas conectam experiências cotidianas a questões maiores.',
			en: 'From the Bahian hinterland to global cities, from social care to technology: our subjects connect everyday experience to larger questions.',
		},
		items: [
			{
				number: '01',
				title: { pt: 'Pessoas', en: 'People' },
				detail: {
					pt: 'Histórias, escolhas e diferentes formas de viver.',
					en: 'Stories, choices, and different ways of living.',
				},
			},
			{
				number: '02',
				title: { pt: 'Lugares', en: 'Places' },
				detail: {
					pt: 'Culturas, territórios e o que existe além das fronteiras.',
					en: 'Cultures, places, and what lies beyond borders.',
				},
			},
			{
				number: '03',
				title: { pt: 'Ideias', en: 'Ideas' },
				detail: {
					pt: 'Pensamentos que desafiam certezas e abrem caminhos.',
					en: 'Thoughts that challenge assumptions and open new paths.',
				},
			},
			{
				number: '04',
				title: { pt: 'Experiências', en: 'Experiences' },
				detail: {
					pt: 'Trabalho, educação, tecnologia e mobilidade social.',
					en: 'Work, education, technology, and social mobility.',
				},
			},
		],
	},
	hosts: {
		eyebrow: {
			pt: 'Quem conduz as conversas',
			en: 'The voices behind the conversations',
		},
		title: {
			pt: 'Duas perspectivas. Uma curiosidade em comum.',
			en: 'Two perspectives. A shared curiosity.',
		},
		body: {
			pt: 'Um diálogo entre gerações, países e percursos profissionais. Compartilhamos o contexto necessário para a conversa e preservamos os detalhes que pertencem à vida privada.',
			en: 'A dialogue across generations, countries, and career paths. We share the context a conversation needs and keep private what belongs to private life.',
		},
		profiles: [
			{ name: { pt: 'José', en: 'José' }, role: { pt: 'Uma perspectiva construída entre o Nordeste brasileiro e Londres', en: 'A perspective shaped between Brazil’s Northeast and London' }, bio: { pt: 'Baiano, vive no Reino Unido e estuda social care. Sua trajetória passa por mudanças de cidade, trabalho e recomeços — experiências que dão ao podcast uma visão prática sobre mobilidade, cuidado e adaptação.', en: 'Born in Bahia and based in the United Kingdom, he studies social care. His path spans moves between cities, work, and new beginnings—bringing a practical view of mobility, care, and adaptation to the podcast.' } },
			{ name: { pt: 'Gabriel', en: 'Gabriel' }, role: { pt: 'Uma perspectiva entre Brasil, Argentina e tecnologia', en: 'A perspective across Brazil, Argentina, and technology' }, bio: { pt: 'Paulistano, viveu em diferentes regiões do Brasil e em Buenos Aires, onde trabalhou com música e atendimento. Hoje é engenheiro de software; seu percurso aproxima cultura, idiomas, trabalho e tecnologia.', en: 'Born in São Paulo, he has lived in different parts of Brazil and in Buenos Aires, where he worked in music and customer service. Now a software engineer, he connects culture, languages, work, and technology.' } },
		],
	},
	episodes: {
		eyebrow: { pt: 'Episódios', en: 'Episodes' },
		status: { pt: 'Pautas em desenvolvimento', en: 'Topics in development' },
		title: {
			pt: 'Conversas com uma pergunta no centro.',
			en: 'A question at the heart of every conversation.',
		},
		body: {
			pt: 'A primeira temporada está sendo planejada. Estas pautas mostram o recorte editorial e podem mudar durante a produção; os episódios publicados serão disponibilizados aqui e no YouTube.',
			en: 'The first season is in development. These topics show the editorial direction and may change during production; published episodes will be available here and on YouTube.',
		},
		items: [
			{ number: '01', title: { pt: 'Recomeçar em outro país', en: 'Starting over in another country' }, question: { pt: 'O que muda quando a vida atravessa fronteiras?', en: 'What changes when life crosses borders?' }, detail: { pt: 'Adaptação, idioma, pertencimento e as expectativas que acompanham a migração.', en: 'Adaptation, language, belonging, and the expectations that come with migration.' } },
			{ number: '02', title: { pt: 'Trabalho que sustenta e transforma', en: 'Work that sustains and changes us' }, question: { pt: 'Como o trabalho molda nossas escolhas e nossa identidade?', en: 'How does work shape our choices and identity?' }, detail: { pt: 'Do trabalho físico aos serviços e à tecnologia: dignidade, oportunidade e mudança de carreira.', en: 'From physical work to services and technology: dignity, opportunity, and career change.' } },
			{ number: '03', title: { pt: 'Aprender em qualquer fase da vida', en: 'Learning at every stage of life' }, question: { pt: 'O que torna possível voltar a estudar e mudar de direção?', en: 'What makes it possible to return to study and change direction?' }, detail: { pt: 'Educação adulta, conciliação com o trabalho e os caminhos que se abrem com novas habilidades.', en: 'Adult education, balancing study with work, and the paths new skills can open.' } },
			{ number: '04', title: { pt: 'Cuidado como trabalho e como valor', en: 'Care as work and as a value' }, question: { pt: 'Quem cuida, como esse trabalho é reconhecido?', en: 'Who provides care, and how is that work valued?' }, detail: { pt: 'Uma conversa sobre social care, responsabilidade coletiva e as estruturas que apoiam pessoas.', en: 'A conversation about social care, shared responsibility, and the systems that support people.' } },
			{ number: '05', title: { pt: 'Fronteiras, sotaques e pertencimento', en: 'Borders, accents, and belonging' }, question: { pt: 'Onde a gente se sente em casa quando vive entre lugares?', en: 'Where do we feel at home when we live between places?' }, detail: { pt: 'Identidade cultural, língua e a experiência de circular entre diferentes comunidades.', en: 'Cultural identity, language, and moving between different communities.' } },
			{ number: '06', title: { pt: 'Construir, errar e recomeçar', en: 'Building, failing, and beginning again' }, question: { pt: 'O que um projeto que não deu certo ainda pode ensinar?', en: 'What can a project that did not work still teach us?' }, detail: { pt: 'Empreendedorismo com os pés no chão: risco, responsabilidade, aprendizado e recuperação.', en: 'Grounded entrepreneurship: risk, responsibility, learning, and recovery.' } },
		],
		formatLabel: { pt: 'Como funciona', en: 'How it works' },
		format: { pt: 'Conversa entre os apresentadores • tema e pergunta definidos • contexto antes da opinião • espaço para convidados e novas perspectivas.', en: 'A conversation between the hosts • a defined topic and question • context before opinion • room for guests and new perspectives.' },
	},
	guests: {
		eyebrow: { pt: 'Novas vozes', en: 'New voices' },
		title: {
			pt: 'Toda perspectiva tem algo a acrescentar.',
			en: 'Every perspective has something to add.',
		},
		body: {
			pt: 'Acreditamos no valor de ouvir quem viveu experiências diferentes das nossas. Por isso, abrimos espaço para convidados compartilharem suas histórias, conhecimentos e pontos de vista.',
			en: "We believe in the value of listening to people whose experiences differ from our own. That's why we make room for guests to share their stories, knowledge, and points of view.",
		},
		principles: [
			{ pt: 'Histórias reais', en: 'Real stories' },
			{ pt: 'Ideias diferentes', en: 'Different ideas' },
			{ pt: 'Conversas abertas', en: 'Open conversations' },
		],
		contactTitle: { pt: 'Tem uma história ou perspectiva que pode ampliar a conversa?', en: 'Have a story or perspective that could broaden the conversation?' },
		contactBody: { pt: 'Use o formulário para falar sobre participação, pautas, parcerias ou outras mensagens para a equipe.', en: 'Use the form to get in touch about guest appearances, topics, partnerships, or other messages for the team.' },
		nameLabel: { pt: 'Nome', en: 'Name' },
		emailLabel: { pt: 'Seu e-mail', en: 'Your email' },
		subjectLabel: { pt: 'Assunto', en: 'Subject' },
		messageLabel: { pt: 'Mensagem', en: 'Message' },
		sendLabel: { pt: 'Enviar mensagem', en: 'Send message' },
		sendingLabel: { pt: 'Enviando…', en: 'Sending…' },
		successMessage: { pt: 'Mensagem enviada. Obrigado por entrar em contato.', en: 'Message sent. Thanks for getting in touch.' },
		errorMessage: { pt: 'Não foi possível enviar agora. Tente novamente em instantes.', en: 'Your message could not be sent right now. Please try again shortly.' },
		youtubeLabel: { pt: 'Acompanhe no YouTube', en: 'Follow on YouTube' },
		privacyNote: { pt: 'O serviço de formulário processa seus dados e encaminha a mensagem para nossa equipe.', en: 'The form service processes your details and forwards the message to our team.' },
	},
	closing: {
		title: {
			pt: 'O próximo mundo pode começar com uma conversa.',
			en: 'The next world may begin with a conversation.',
		},
		body: {
			pt: 'Acompanhe o Outros Mundos. Há sempre algo novo para descobrir.',
			en: 'Follow Outros Mundos. There is always something new to discover.',
		},
		primary: { pt: 'Explorar episódios', en: 'Explore episodes' },
		note: {
			pt: 'Novos episódios em breve.',
			en: 'New episodes coming soon.',
		},
	},
	footer: {
		brand: { pt: 'Outros Mundos | Podcast', en: 'Outros Mundos | Podcast' },
		tagline: {
			pt: 'Conversas que ampliam perspectivas.',
			en: 'Conversations that broaden perspectives.',
		},
		navLabel: { pt: 'Seções', en: 'Sections' },
	},
} as const;
