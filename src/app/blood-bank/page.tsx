export const metadata = { title: "CurePlus Blood Bank | SMT Trust" };

export default function BloodBankPage() {
  return (
    <div className="w-full px-4 md:px-10 pb-5 relative bg-white inline-flex flex-col justify-start items-center overflow-hidden">
      {/* Hero heading + CTA */}
      <div className="w-full max-w-[1500px] flex flex-col justify-start items-center gap-12 md:gap-48 overflow-hidden">
        <div className="self-stretch flex flex-col justify-center items-center gap-6">
          <div className="self-stretch flex flex-col justify-center items-center gap-4">
            <div className="self-stretch text-center text-black text-4xl md:text-6xl font-normal font-['Crimson_Text'] leading-[38px] md:leading-[54px]">
              CurePlus Blood Bank
            </div>
            <div className="w-full md:w-96 text-center text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
              Saving lives is its own reward, but at CurePlus, we like to thank our donors with something special.
            </div>
          </div>
          <button className="px-5 py-3.5 bg-yellow-800 rounded-full inline-flex justify-center items-center gap-0.5">
            <span className="text-white text-sm font-bold font-['DM_Sans'] leading-5">Learn More</span>
            <span className="w-1.5 h-1.5 bg-white" />
          </button>
        </div>

        {/* Hero image frame */}
        <div className="self-stretch h-60 md:h-96 relative rounded-[30px] flex items-center justify-center">
  <div className="w-[907px] h-[644px] rounded-3xl border-2 border-white/50 overflow-hidden flex items-center justify-center">
    <img
      className="w-[869.74px] h-[607.44px] rounded-2xl object-cover"
      src="/blood-bank/blood.png"
      alt="Blood bank hero"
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
                  To build a strong and self-sustaining community of 30,000 voluntary blood donors across the district by 2026, ensuring a consistent and timely supply of safe blood for emergency care and ongoing medical treatments.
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
                  To create a sustainable and compassionate blood donation ecosystem that empowers individuals to save lives, while nurturing a culture of voluntary giving, unity, and care within the community.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Intro + image */}
        <div className="w-full max-w-[1500px] pb-20 inline-flex justify-start items-center gap-5">
          <div className="flex-1 pt-14 pb-20 border-t border-gray-200 inline-flex flex-col justify-start items-start gap-10">
            <div className="self-stretch md:pr-20 flex flex-col gap-10">
              <div className="text-neutral-950 text-2xl md:text-3xl font-medium font-['Playfair_Display']">
                Saving Lives, One Donation at a Time
              </div>
              <div className="w-full max-w-[510px] text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                Donate today, as every drop makes a difference!
              </div>
            </div>
            <div className="self-stretch">
              <div className="self-stretch md:pr-20 py-5 border-t border-gray-200 inline-flex justify-center items-start gap-7">
                <div className="flex-1 text-black text-base font-normal font-['DM_Sans'] leading-5">
                  CurePlus Blood Bank, by Dr. M.D. Sachidananda Murthy Memorial Educational Trust, ensures safe and timely blood access across Karnataka. Headquartered in Mysuru with a 2,000+ unit capacity, we serve CurePlus Hospitals and rural areas through mobile units and storage centers, bringing life-saving support closer to those in need.
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-[1600px] inline-flex flex-col justify-center items-center gap-5">
            <img className="w-72 md:w-96 h-60 md:h-80 rounded-3xl" src="/blood-bank/A.png" alt="Donation visual" />
          </div>
        </div>

        {/* About block */}
        <div className="w-full max-w-[1500px] pb-28 inline-flex justify-start items-start gap-12">
          <img className="flex-1 self-stretch p-2.5 rounded-3xl" src="/blood-bank/ai van.png" alt="About visual" />
          <div className="flex-1 pl-0 md:pl-12 inline-flex flex-col justify-center items-start gap-10">
            <div className="self-stretch md:pr-20 flex flex-col gap-10">
              <div className="text-neutral-950 text-2xl md:text-3xl font-medium font-['Playfair_Display']">About Us</div>
              <div className="w-full max-w-[510px] text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                CurePlus Blood Bank ensures safe, timely, and accessible blood services across Karnataka—connecting donors, hospitals, and communities to save lives.
              </div>
            </div>
            <div className="self-stretch">
              <div className="self-stretch md:pr-20 py-5 border-t border-gray-200 inline-flex justify-center items-start gap-7">
                <div className="flex-1 text-black text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                  Welcome to CurePlus Blood Bank, an initiative by Dr. M. D. Sachidananda Murthy Memorial Educational Trust, dedicated to saving lives through an advanced blood storage and distribution network. Based in Mysuru with a 2,000-unit capacity, we support CurePlus Hospitals and rural areas across Karnataka. Through our Sudhanand Arogya Vahini mobile labs and storage centers, we ensure safe, timely, and accessible blood services for even the most remote regions. Working with donors, hospitals, and organizations, CurePlus bridges the gap between those who can give and those in need.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tail stripe: keep footer-only version, since shared Footer already renders its own stripe.
          Remove duplicates from here if you want only the global Footer’s stripe. */}
    </div>
  );
}
