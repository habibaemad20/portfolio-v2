import Btn from './Btn'

export default function Hero({ t }) {
  const h = t.hero

  return (
    <section id="top" className="relative overflow-hidden min-h-[100svh] flex items-center">
      <div className="hero-sky" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 pt-28 pb-16 flex flex-col items-center lg:grid lg:grid-cols-[1fr_1.35fr] lg:items-start">
        {/* الكلام: على الموبايل مزاح لجنب وداخل على غيمة الصورة، على الكمبيوتر نازل عنها */}
        <div className="order-2 lg:order-1 relative z-20 w-[90%] sm:w-[64%] max-w-[560px] self-end -mt-10 sm:-mt-14 lg:self-auto lg:w-full lg:ms-auto lg:-me-16 lg:mt-28">
          <div className="tcloud float-b">
            <span className="tc-shadow"><span className="tc-bg" /></span>
            <div className="tc-in">
              <p className="t-hi text-acc">{h.hi}</p>
              <h1 className="t-name display font-semibold text-fg">{t.name}</h1>
              <p className="t-role text-mut">{h.role}</p>
            </div>
          </div>

          <div className="flex justify-center items-start gap-1 -mt-5">
            <Btn cloud className="float-a" href="#projects">{h.c1}</Btn>
            <Btn cloud className="float-b mt-4" href={h.cvFile} download variant="ghost">{h.cv}</Btn>
          </div>
        </div>

        {/* الصورة: أعلى من الكلام على الكمبيوتر */}
        <div className="order-1 lg:order-2 relative w-full flex justify-center lg:-translate-y-4">
          <span className="puff p1" />
          <span className="puff p2" />
          <div className="pcloud float-a">
            <span className="pc-shadow">
              <span className="pc-rim" />
              <img className="pc-img" src="../../public/WhatsApp Image 2026-12-07 at 2.48.44 AM.jpeg" alt={t.name} />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}