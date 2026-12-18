

function Homepage() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">


      
      <nav className="fixed top-0 left-0 z-50 flex w-full justify-end items-center pr-45 gap-8 border-b border-white/10 bg-[#111111] p-6">
        <a href="#" className="hover:text-white text-2xl text-right pr-10">Home</a>
        <a href="#" className="hover:text-white text-2xl text-right pr-10">Collection</a>
        <a href="#" className="hover:text-whitet text-2xl text-right pr-10">Booking</a>
      </nav>

{/* 1st pic */}

    <header className="flex min-h-[70vh] flex-col items-end justify-center pr-80">
  <h1 className="text-8xl font-bold font-[cedarville_cursive] text-white">
    Mecosono
  </h1>
 
        <h2 className="mt-5 text-5xl font-[cursive] items-end text-gray">
          "Facere, Prodere, Animare"
        </h2>
      </header>


   
      <section className="w-full pr-30 max-w-5xl px-8 py-20 px-65">
        <h1 className="mb-8 text-8xl font-bold text-white-500">
          OUR STORY
        </h1>


       <div className=" space-y-6 leading-8 text-gray-300 text-2xl">
          <p>
            The first members of Mecosono had all come from Rizal, the eastern
            part of Metro Manila, hence the acronym MECO which means Metro East
            Chamber Orchestra. SONO comes from the Latin word 'sound.' Mecosono's
            unique proposition comes from its openness and creativity in
            interpreting various genres in the broad field of music. While strong
            in the classical modes, the group also interprets modern and
            contemporary music. Mecosono arranges (i.e. notates) their own
            orchestrations.
</p>
<p>
            Since its establishment in 2018, Mecosono has arranged and
            orchestrated almost a hundred pieces for its own performances. In
            late 2019, Mecosono accompanied the John Van De Steen Choir in a
            concert pilgrimage tour in Rome and other cities in Italy as part
            of the choir's tenth anniversary and also as thanksgiving for the
            start of the celebrations of 500 years of Christianity in the
            Philippines.
</p>
<p>
             MECOSONO is a Chamber Orchestra and Band formed with the goal of
            establishing a Performing Arts Institute strong in the classical,
            modern and contemporary forms of music and other performing arts.
            The Mecosono concept was contemplated in 2017 and was formally
            established in 2018, although its members started playing together
            as early as 2015.
          </p>
        </div>
      </section>


      {/* MISSION */}
      <section className="bg-[#202020] px-6 py-20 text-center">
        <h2 className="mb-6 text-4xl font-bold text-yellow-500">
          MISSION
        </h2>


        <h3 className="text-2xl italic text-gray-300">
          "To create, To perform, To inspire."
        </h3>
      </section>


      {/* OFFICERS */}
      <section id="officers" className="mx-auto max-w-6xl px-8 py-20">
        <h1 className="mb-12 text-center text-4xl font-bold text-yellow-500">
          OFFICERS
        </h1>


        <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["William Khalid Vibar", "President"],
            ["Dane Grant Perpetua", "Logistics Director"],
            ["Angela Bianca Chu", "Logistics Director"],
            ["Irish Glenn Portugal", "Logistics Director"],
            ["Maxine Mary Vianney Gozum", "Social Media Manager"],
            ["Jemely Apayo", "Librarian & Finance Delegate"],
          ].map(([name, position]) => (
            <div
              key={name}
              className="border border-white/10 bg-[#202020] p-8 transition hover:border-yellow-500"
            >
              <h3 className="mb-3 text-xl font-bold">{name}</h3>
              <p className="text-yellow-500">{position}</p>
            </div>
          ))}
        </div>
      </section>


    </div>
  );
}

Import.css
export default Homepage;



