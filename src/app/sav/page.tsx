export const metadata = { title: "Sudhanand Arogya Vahini (SAV) | SMT Trust" };

export default function SavPage() {
  return (
    <div className="w-full px-4 md:px-10 pb-5 relative bg-white inline-flex flex-col justify-start items-center overflow-hidden">
      {/* Hero heading */}
      <div className="w-full max-w-[1500px] flex flex-col justify-start items-center gap-12 md:gap-48 overflow-hidden">
        <div className="self-stretch flex flex-col justify-center items-center gap-6">
          <div className="self-stretch flex flex-col justify-center items-center gap-4">
            <div className="self-stretch text-center text-black text-4xl md:text-6xl font-normal font-['Crimson_Text'] leading-[38px] md:leading-[54px]">
              Sudhanand Arogya Vahini (SAV)
            </div>
            <div className="w-full md:w-[568px] text-center text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
              SAV closes this gap by deploying fully equipped mobile healthcare units, guaranteeing that everyone has access to essential medical care
            </div>
          </div>
        </div>

        {/* Hero image frame */}
        <div className="self-stretch h-60 md:h-96 relative rounded-[30px] flex items-center justify-center">
          <div className="w-[907px] h-[644px] rounded-3xl border-2 border-white/50 overflow-hidden flex items-center justify-center">
            <img
              className="w-[869.74px] h-[607.44px] rounded-3xl object-cover"
              src="/sav/ai van.png"
              alt="SAV hero"
            />
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="w-full max-w-[1200px] py-10 flex flex-col justify-start items-start">
        <div className="self-stretch pt-20 pb-14 border-t-[0.50px] border-gray-200 flex flex-col justify-start items-start gap-6">
          <div className="self-stretch md:pr-96 flex flex-col justify-start items-start gap-6">
            <div className="text-black text-4xl md:text-6xl font-normal font-['Crimson_Text'] leading-[38px] md:leading-[54px]">
              Our Mission & Vision
            </div>
            <div className="text-neutral-500 text-base font-normal font-['DM_Sans'] leading-5">
              Creating impact through education and compassionate care
            </div>
          </div>

          <div className="self-stretch pt-10 inline-flex justify-start items-start gap-5 flex-wrap content-start">
            {/* Mission */}
            <div className="flex-1 min-w-64 pr-5 py-10 border-t border-gray-200 inline-flex flex-col justify-start items-start gap-6">
              <div className="w-6 h-6 relative overflow-hidden">
                <div className="w-4 h-3.5 left-[4px] top-[3px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-black" />
                <div className="w-0.5 h-2 left-[10px] top-[9.50px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-black" />
                <div className="w-4 h-1 left-[3px] top-[17px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-black" />
              </div>
              <div className="self-stretch flex flex-col gap-5">
                <div className="text-black text-3xl md:text-4xl font-normal font-['Crimson_Text'] leading-10">Mission</div>
                <div className="text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                  To deliver accessible, affordable, and high-quality healthcare to underserved communities through mobile units and outreach programs
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="flex-1 min-w-64 pr-5 py-10 border-t border-gray-200 inline-flex flex-col justify-start items-start gap-5">
              <div className="w-6 h-6 relative overflow-hidden">
                <div className="w-5 h-5 left-[2px] top-[2px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-black" />
                <div className="w-1 h-1 left-[10px] top-[10px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-black" />
                <div className="w-5 h-5 left-[2px] top-[2px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-black" />
              </div>
              <div className="self-stretch flex flex-col gap-5">
                <div className="text-black text-3xl md:text-4xl font-normal font-['Crimson_Text'] leading-10">Vision</div>
                <div className="text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                  A self-sufficient healthcare ecosystem where no one is deprived of timely medical care due to financial or geographic barriers
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Intro + image */}
        <div className="w-full max-w-[1500px] pb-20 inline-flex justify-start items-center gap-5">
          <div className="flex-1 pt-14 pb-20 border-t border-gray-200 inline-flex flex-col justify-start items-start gap-10">
            <div className="self-stretch md:pr-20 flex flex-col gap-10">
              <div className="w-96 text-neutral-950 text-2xl md:text-3xl font-medium font-['Playfair_Display']">
                Saving Lives, One Donation at a Time
              </div>
              <div className="w-96 max-w-[510px] text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                SAV was founded with the vision of equitable healthcare access for rural communities
              </div>
            </div>
            <div className="self-stretch">
              <div className="self-stretch md:pr-20 py-5 border-t border-gray-200 inline-flex justify-center items-start gap-7">
                <div className="flex-1 text-black text-base font-normal font-['DM_Sans'] leading-5">
                  The lack of medical infrastructure in these regions often turns minor illnesses into life-threatening conditions. SAV’s mobile units bring healthcare directly to the people, reducing dependency on distant hospitals and improving survival rates.
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-[1600px] inline-flex flex-col justify-center items-center gap-5">
            <img className="w-72 md:w-96 h-60 md:h-80 rounded-3xl" src="/sav/van.png" alt="SAV visual" />
          </div>
        </div>

        {/* Services We Provide */}
        <div className="self-stretch flex flex-col justify-start items-start gap-10">
          <div className="self-stretch md:pr-96 flex flex-col justify-start items-start gap-6">
            <div className="text-black text-4xl md:text-6xl font-normal font-['Crimson_Text'] leading-[38px] md:leading-[54px]">
              Services We Provide
            </div>
            <div className="w-full md:w-[536px] text-neutral-500 text-base font-normal font-['DM_Sans'] leading-5">
              Delivering essential healthcare through mobile units, diagnostic camps, and rural health centers, bringing quality care directly to communities in need.
            </div>
          </div>

          <div className="self-stretch flex flex-col justify-start items-start">
            <div className="self-stretch py-20 border-t border-b border-stone-500 inline-flex justify-start items-start gap-10 md:gap-28">
              <div className="flex-1 flex justify-start items-center">
                <div className="text-black text-2xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Diagnostic Services</div>
              </div>
              <div className="flex-1 text-black text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                On-site testing enables rapid detection of infections, chronic diseases, and risks through portable diagnostics, ensuring early treatment, convenience, and better care
              </div>
            </div>

            <div className="self-stretch py-20 border-b border-stone-500 inline-flex justify-start items-start gap-10 md:gap-28">
              <div className="flex-1 flex justify-start items-center">
                <div className="text-black text-2xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Treatment</div>
              </div>
              <div className="flex-1 text-black text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                Immediate care provides swift diagnosis and treatment for acute and chronic conditions, ensuring timely relief, preventing complications, and enhancing patient outcomes
              </div>
            </div>

            <div className="self-stretch py-20 border-b border-stone-500 inline-flex justify-start items-start gap-10 md:gap-28">
              <div className="flex-1 flex justify-start items-center">
                <div className="text-black text-2xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Emergency Care</div>
              </div>
              <div className="flex-1 text-black text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                First aid ensures rapid response to injuries or medical issues, while emergency transport swiftly moves patients to partner hospitals for advanced care and treatment
              </div>
            </div>

            <div className="self-stretch py-20 border-b border-stone-500 inline-flex justify-start items-start gap-10 md:gap-28">
              <div className="flex-1 flex justify-start items-center">
                <div className="text-black text-2xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Health Education</div>
              </div>
              <div className="flex-1 text-black text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                Community workshops educate on hygiene, nutrition, and disease prevention, promoting healthier lifestyles, reducing illness risks, and empowering proactive well-being
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer stripe is provided by shared Footer; no page-level duplicate here */}
    </div>
  );
}
