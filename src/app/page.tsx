export default function Page() {
  return (
    <div className="w-full px-4 md:px-10 pb-5 relative bg-white inline-flex flex-col justify-start items-center overflow-hidden">
      {/* Hero */}
      <div className="w-full max-w-[1500px] flex flex-col justify-center items-center gap-12 md:gap-48 overflow-hidden">
        <h1 className="w-full max-w-[800px] text-center text-black text-4xl md:text-5xl font-normal font-['Crimson_Text'] leading-[38px] md:leading-[54px]">
  <span className="block">Dr. M. D. Sachidananda Murthy</span>
  <span className="block">Memorial Educational Trust</span>
</h1>

        <div className="self-stretch h-60 md:h-96 relative rounded-[30px] flex items-center justify-center">
  <div className="w-[907px] h-[644px] rounded-3xl border-2 border-white/50 overflow-hidden flex items-center justify-center">
    <img
      className="w-[869.74px] h-[607.44px] rounded-2xl object-cover"
      src="home/hands.png"
      alt="Hero"
    />
  </div>
</div>

      </div>

      {/* Stats and About section */}
      <div className="w-[1200px] max-w-[1200px] py-10 flex flex-col justify-start items-center">
        <div className="self-stretch pt-20 pb-14 border-t-[0.50px] border-gray-200 flex flex-col justify-start items-start gap-12">
          <div className="self-stretch md:pr-96 flex flex-col justify-start items-start gap-12">
            <div className="self-stretch text-black text-4xl md:text-5xl font-normal font-['Crimson_Text'] leading-[38px] md:leading-[54px]">
              Touching Lives, Reaching Every Corner
            </div>
            <div className="self-stretch text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
              Bringing essential care, support, and hope to communities far and wide
            </div>
          </div>

          <div className="self-stretch pt-10 inline-flex justify-start items-start gap-5 flex-wrap content-start">
            <div className="flex-1 min-w-64 pr-5 py-10 border-t border-gray-200 inline-flex flex-col justify-start items-start gap-6">
              <div className="w-6 h-6 relative overflow-hidden">
                <img src="/home/cable.png" className="w-5 h-5 left-[1.81px] top-[2.49px]" />
              </div>
              <div className="self-stretch flex flex-col gap-5">
                <div className="text-black text-2xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">600,000+ Lives Touched</div>
                <div className="text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">we ensure that every individual receives the care they deserve, regardless of their background.</div>
              </div>
            </div>

            <div className="flex-1 min-w-64 pr-5 py-10 border-t border-gray-200 inline-flex flex-col justify-start items-start gap-5">
              <div className="w-6 h-6 relative overflow-hidden">
                <img src="/home/acc.png" className="w-5 h-5 left-[2px] top-[2px]" />
              </div>
              <div className="self-stretch flex flex-col gap-5">
                <div className="text-black text-2xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">10+ Districts Covered</div>
                <div className="text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">Bringing hope and support to even the most remote villages, ensuring no one is left behind.</div>
              </div>
            </div>

            <div className="flex-1 min-w-64 pr-10 py-10 border-t border-gray-200 inline-flex flex-col justify-start items-start gap-6">
              <div className="w-6 h-6 relative overflow-hidden">
                <img src="/home/acc.png" className="w-6 h-5 left-[1px] top-[2px]" />
              </div>
              <div className="self-stretch flex flex-col gap-5">
                <div className="text-black text-2xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">780+ Villages Covered</div>
                <div className="text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">We’ve reached over 780 villages, bringing vital services to communities far and wide.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[1200px] pb-10 inline-flex justify-start items-start gap-5">
          <div className="flex-1 pt-14 pb-20 border-t border-gray-200 inline-flex flex-col justify-start items-start gap-10">
            <div className="self-stretch md:pr-20 flex flex-col gap-10">
              <div className="text-black text-4xl md:text-6xl font-normal font-['Crimson_Text'] leading-[38px] md:leading-[54px]">About SMT</div>
              <div className="w-full max-w-[510px] text-neutral-500 text-base font-normal font-['DM_Sans'] leading-5">
                From nurturing young learners to bringing healthcare to the remotest communities, SMT Trust is transforming lives across Karnataka.
              </div>
            </div>
            <div className="self-stretch">
              <div className="self-stretch md:pr-20 py-5 border-t border-gray-200 inline-flex justify-center items-start gap-7">
                <div className="flex-1 text-black text-base font-normal font-['DM_Sans'] leading-5">
                  Established in March 2013, the Dr. M. D. Sachidananda Murthy Memorial Educational Trust was founded with a dual mission: to educate and to heal. Under the leadership of Dr. Arjun Sachidanand (Founder Trustee) and Mr. Diwakar M. N. (Treasurer), the Trust began its work in the education sector and soon expanded into healthcare.
                  <br /><br />
                  Over the years, the Trust has run a pre-school in Mysore called Bright Champs and provided free education for over 60 students, whilst organizing numerous charitable initiatives aimed at supporting the poor and underprivileged. One of its key projects is the Sudhanand Arogya Vahini, a mobile health initiative developed in response to the COVID-19 pandemic. The project has served numerous rural areas with diagnostic services and continues to do so.
                  <br /><br />
                  The Trust has now embarked on another, potentially life-saving project, called the CurePlus Blood Bank. It has the capacity to store 2,000 units of blood and will be able to provide it to many regions of Mysore, Chamajanagara, Hassan, Mandya, Kodagu and more.
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-[1600px] inline-flex flex-col justify-start items-start gap-5">
            <img className="self-stretch h-[711px] p-7 rounded-[30px]" src="/home/logo2.png" alt="About image" />
          </div>
        </div>

        <div className="w-full max-w-[1500px] pb-28 flex flex-col justify-start items-start">
  <div
    className="self-stretch px-6 md:px-14 py-10 md:py-16 rounded-[30px] flex flex-col justify-center items-start gap-6 md:gap-10 overflow-hidden bg-black/30 bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: "url('/home/shake.jpg')" }}
  >
    <div className="w-full md:w-[810px] flex flex-col gap-6">
      <div className="text-white text-2xl md:text-4xl font-normal font-['Crimson_Text'] leading-8 md:leading-10">
        Get Involved
      </div>
      <div className="w-full md:w-96 text-white text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
        Join us as a volunteer or partner. Your time, funds, or expertise helps bring quality healthcare to more people.
      </div>
    </div>

    <button className="px-5 py-3.5 bg-yellow-800 rounded-full inline-flex justify-center items-center gap-1">
      <span className="text-white text-sm font-bold font-['DM_Sans'] leading-5">
        Contact Us
      </span>
      <span className="w-1.5 h-1.5 bg-white" />
    </button>
  </div>
</div>


        <div className="w-full max-w-[1500px] pb-28 inline-flex justify-start items-start gap-5">
          <img className="flex-1 self-stretch p-2.5 rounded-[30px]" src="/home/donate.png" alt="Donate visual" />
          <div className="flex-1 pl-0 md:pl-12 py-10 md:py-20 border-t border-gray-200 inline-flex flex-col justify-center items-start gap-8 md:gap-12">
            <div className="text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">
              "Every contribution you make helps us bring essential healthcare, education, and support to communities that need it most. By donating today, you are not just giving funds, you are giving hope, improving lives, and creating a brighter future for countless families."
            </div>
            <div className="flex flex-col gap-4">
              <button className="px-5 py-3.5 bg-yellow-800 rounded-full inline-flex justify-center items-center gap-1">
                <span className="text-white text-sm font-bold font-['DM_Sans'] leading-5">Donate Now</span>
                <span className="w-1.5 h-1.5 bg-white" />
              </button>
              <div className="text-black text-lg font-normal font-['Crimson_Text'] leading-4">Every Donation Brings Hope</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trustees */}
      <div className="self-stretch pb-28 flex flex-col justify-start items-start">
        <div className="self-stretch text-center text-black text-3xl md:text-4xl font-normal font-['Crimson_Text'] leading-9">
          Meet Our Trustees
        </div>

        <div className="self-stretch px-6 md:px-16 pt-10 md:pt-20 inline-flex justify-center items-start gap-8 flex-wrap">
  {[
    { name: "Dr. Sini Arjun", role: "Pathologist", img: "/home/sini.png" },
    { name: "Dr. Arjun Sachidanand", role: "Orthopaedic Surgeon", img: "/home/arjun.png" },
    { name: "Mr. Diwakar M. N.", role: "Field Operations", img: "/home/diwakar.png" },
  ].map((p, i) => (
    <div
      key={i}
      className="w-80 md:w-96 h-80 bg-white rounded-2xl shadow-[0px_6px_12px_0px_rgba(0,0,0,0.03)] outline outline-1 outline-offset-[-1px] outline-black/10 flex flex-col justify-center items-start overflow-hidden"
    >
      <img className="self-stretch h-60 object-cover rounded-2xl" src={p.img} alt={p.name} />
      <div className="self-stretch p-6 flex flex-col justify-center items-center">
        <div className="h-9 flex flex-col justify-center items-center gap-2">
          <div className="text-black text-xl font-medium font-['Inter'] leading-7">{p.name}</div>
        </div>
        <div className="text-black text-lg font-medium font-['Inter'] leading-7">{p.role}</div>
      </div>
    </div>
  ))}
</div>

<div className="self-stretch px-6 md:px-16 pt-10 inline-flex justify-center items-start gap-8 flex-wrap">
  {[
    { name: "Mr. Devadas", role: "Volunteer", img: "/home/devdas.png" },
    { name: "Ms. Akshata Ganesh", role: "Teacher & Scholar", img: "/home/akshata.png" },
    { name: "Mr. Abhinandan S. Rao", role: "Project Manager", img: "/home/abhi.png" },
  ].map((p, i) => (
    <div
      key={i}
      className="w-80 md:w-96 bg-white rounded-2xl shadow-[0px_6px_12px_0px_rgba(0,0,0,0.03)] outline outline-1 outline-offset-[-1px] outline-black/10 flex flex-col justify-center items-start overflow-hidden"
    >
      <img className="self-stretch h-60 object-cover rounded-2xl" src={p.img} alt={p.name} />
      <div className="self-stretch p-6 flex flex-col justify-center items-center">
        <div className="h-9 flex flex-col justify-center items-center gap-2">
          <div className="text-black text-xl font-medium font-['Inter'] leading-7">{p.name}</div>
        </div>
        <div className="text-black text-lg font-medium font-['Inter'] leading-7">{p.role}</div>
      </div>
    </div>
  ))}
</div>

      </div>
    </div>
  );
}
