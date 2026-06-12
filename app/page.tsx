'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PHOTOS = [
  '/images/maria-01.jpeg',
  '/images/maria-02.jpeg',
  '/images/maria-03.jpeg',
  '/images/maria-04.jpeg',
  '/images/maria-05.jpeg',
  '/images/maria-06.jpeg',
  '/images/maria-07.jpeg',
  '/images/maria-08.jpeg',
  '/images/maria-09.jpeg',
  '/images/maria-10.jpeg',
  '/images/maria-11.jpeg',
  '/images/maria-12.jpeg',
  '/images/maria-13.jpeg',
  '/images/maria-14.jpeg',
  '/images/maria-15.jpeg',
  '/images/maria-16.jpeg',
  '/images/maria-17.jpeg',
  '/images/maria-18.jpeg',
]

const LETTER_PARAGRAPHS = [
  'Amor,',
  'Como descrever a nossa história? Como explicar que tudo começou com um simples "oi" no Facebook?',
  'Hoje, olhando as nossas fotos, senti meus olhos se encherem de lágrimas. Cada imagem trouxe de volta uma lembrança, um momento, uma fase da nossa vida. E foi impossível não pensar em tudo o que construímos juntos ao longo desses 11 anos.',
  'Quem diria que uma mensagem tão simples mudaria completamente a minha vida?',
  'Depois daquele primeiro "oi", fui conhecendo você aos poucos. Descobri o seu jeito, os seus sonhos, as suas qualidades e até os seus defeitos. E, sem perceber, fui me apaixonando cada vez mais pela mulher incrível que você é.',
  'Nesses 11 anos, vivemos momentos inesquecíveis. Tivemos dias de muita felicidade, conquistas, risadas e sonhos realizados. Também enfrentamos desafios, dificuldades e momentos em que a vida tentou nos colocar à prova. Mas existe uma coisa que nunca mudou: você sempre esteve ao meu lado.',
  'E então, cinco anos depois do início da nossa história, a vida nos deu o maior presente que poderíamos receber: o Jonathan. A partir daquele momento, nosso amor ganhou uma nova forma. Deixamos de ser apenas namorados construindo uma história juntos e nos tornamos uma família.',
  'Ver você se tornar mãe foi uma das coisas mais bonitas que já presenciei. Em cada cuidado, em cada preocupação, em cada demonstração de amor pelo nosso filho, eu encontrei ainda mais motivos para admirar a mulher extraordinária que você é.',
  'Hoje, quando olho para trás, vejo que não foram apenas 11 anos. Foram 11 anos de cumplicidade, parceria, aprendizado, crescimento e amor. Foram 11 anos construindo uma vida, superando desafios, realizando sonhos e escrevendo uma história que tenho orgulho de viver todos os dias.',
  'Seu carinho, seu cheiro, seu beijo, seu abraço e esse jeito leve que você tem de enxergar a vida continuam me encantando como no primeiro dia. Mesmo depois de todo esse tempo, você ainda é a pessoa que faz meu coração se sentir em casa.',
  'Eu sei que não sou a melhor pessoa para transformar sentimentos em palavras. Talvez eu nunca consiga expressar exatamente tudo o que você representa para mim. Mas quero que você saiba que meu amor por você está presente em cada gesto, em cada cuidado, em cada momento em que escolho caminhar ao seu lado.',
  'Obrigado por esses 11 anos. Obrigado por cada sorriso, cada abraço, cada conversa até tarde, cada desafio superado e, principalmente, por ter construído essa linda família comigo.',
  'Se eu pudesse voltar no tempo até aquele dia em que recebi a sua primeira mensagem, eu responderia aquele "oi" mil vezes novamente. Porque foi através dele que encontrei o amor da minha vida.',
  'Eu te amo mais do que as palavras conseguem explicar.',
  'Feliz Dia dos Namorados.',
  'Com todo o meu amor,',
  'Do seu eterno namorado,',
  'Lucas. ❤️',
]

function PhotoRow({
  reverse = false,
  top,
  duration = 55,
}: {
  reverse?: boolean
  top: string
  duration?: number
}) {
  const photos = [...PHOTOS, ...PHOTOS]

  return (
    <motion.div
      className="absolute left-0 flex gap-4 opacity-40"
      style={{
        top,
        width: 'max-content',
      }}
      animate={{
        x: reverse ? ['-50%', '0%'] : ['0%', '-50%'],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      {photos.map((src, index) => (
        <div
          key={`${src}-${index}`}
          className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-2xl sm:h-36 sm:w-36"
        >
          <img src={src} alt="" className="h-full w-full object-cover" />
        </div>
      ))}
    </motion.div>
  )
}

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#08040a]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,80,130,0.28),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,185,100,0.22),transparent_34%),linear-gradient(160deg,#09040a_0%,#1b0813_45%,#09040a_100%)]" />

      <PhotoRow top="4%" duration={65} />
      <PhotoRow top="25%" duration={75} reverse />
      <PhotoRow top="46%" duration={70} />
      <PhotoRow top="67%" duration={80} reverse />
      <PhotoRow top="88%" duration={90} />

      <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70" />
    </div>
  )
}

function Opening({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9 }}
        className="max-w-xl rounded-[2.5rem] border border-white/20 bg-black/45 px-8 py-12 shadow-[0_40px_120px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
      >
        <p className="mb-5 text-xs uppercase tracking-[0.4em] text-rose-200/70">
          11 anos juntos
        </p>

        <h1 className="text-5xl font-black leading-tight text-white sm:text-7xl">
          Para Maria ❤️
        </h1>

        <p className="mx-auto mt-7 max-w-md font-serif text-lg italic leading-relaxed text-white/75">
          Uma história que começou com um simples “oi” e virou amor, família e vida inteira.
        </p>

        <button
          onClick={onOpen}
          className="mt-10 rounded-full border border-rose-200/30 bg-rose-200/15 px-8 py-4 text-sm uppercase tracking-[0.25em] text-rose-100 transition hover:bg-rose-200/25"
        >
          Abrir carta
        </button>
      </motion.div>
    </section>
  )
}

function Letter() {
  return (
    <section className="relative z-10 px-5 py-16">
      <motion.article
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="mx-auto max-w-3xl rounded-[2rem] border border-white/20 bg-black/58 px-7 py-10 shadow-[0_40px_120px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:px-12 sm:py-14"
      >
        <div className="mb-10 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.38em] text-rose-200/70">
            Nossa carta
          </p>
          <h2 className="text-3xl font-black text-white sm:text-5xl">
            O nosso “oi” virou uma vida
          </h2>
          <div className="mx-auto mt-7 h-px w-40 bg-gradient-to-r from-transparent via-rose-200/60 to-transparent" />
        </div>

        <div className="space-y-6">
          {LETTER_PARAGRAPHS.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + index * 0.045 }}
              className={`font-serif leading-relaxed ${
                index === 0
                  ? 'text-3xl italic text-rose-200'
                  : index === 3 || index === 12
                  ? 'rounded-2xl border-l-2 border-rose-200/60 bg-white/10 px-5 py-4 text-xl italic text-white'
                  : index >= LETTER_PARAGRAPHS.length - 5
                  ? 'text-xl italic text-rose-100'
                  : 'text-lg text-white/86'
              }`}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <div className="mx-auto mt-10 h-px w-full bg-gradient-to-r from-transparent via-rose-200/45 to-transparent" />
        <div className="mt-8 text-center text-5xl">❤️</div>
      </motion.article>
    </section>
  )
}

function VideoSection() {
  return (
    <section className="relative z-10 px-5 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85 }}
        className="mx-auto max-w-md rounded-[2rem] border border-white/20 bg-black/62 p-4 shadow-[0_40px_120px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:p-5"
      >
        <p className="mb-5 text-center text-xs uppercase tracking-[0.38em] text-rose-200/70">
          Nosso vídeo
        </p>

        <div className="relative w-full overflow-hidden rounded-[1.5rem] bg-black shadow-2xl">
          <iframe
            className="h-[620px] w-full sm:h-[700px]"
            src="https://www.youtube.com/embed/WaBR85CcvzM?rel=0&modestbranding=1&playsinline=1"
            title="Nosso vídeo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        <a
          href="https://youtube.com/shorts/WaBR85CcvzM?feature=share"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 block text-center text-sm text-rose-100/70 underline underline-offset-4"
        >
          Abrir vídeo no YouTube
        </a>
      </motion.div>
    </section>
  )
}

function FinalSection() {
  return (
    <section className="relative z-10 px-6 pb-28 text-center">
      <motion.div
        animate={{ scale: [1, 1.18, 1] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="mb-8 text-6xl"
      >
        ❤️
      </motion.div>

      <h2 className="text-4xl font-black text-white sm:text-6xl">
        Feliz Dia dos Namorados
      </h2>

      <p className="mx-auto mt-6 max-w-md font-serif text-xl italic leading-relaxed text-white/75">
        Eu te amo mais do que as palavras conseguem explicar.
      </p>

      <p className="mt-7 text-lg text-rose-100">Lucas.</p>
    </section>
  )
}

export default function ValentinesMaria() {
  const [opened, setOpened] = useState(false)

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <AnimatedBackground />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="opening"
            exit={{ opacity: 0, scale: 0.97, y: -20 }}
            transition={{ duration: 0.55 }}
          >
            <Opening onOpen={() => setOpened(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75 }}
          >
            <Letter />
            <VideoSection />
            <FinalSection />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}