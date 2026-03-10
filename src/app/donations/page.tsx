export const metadata = { title: "Donations | SMT Trust" };

export default function DonationsPage() {
  return (
    <div className="w-full px-4 md:px-10 pb-5 relative bg-white inline-flex flex-col justify-start items-center overflow-hidden">
      {/* Hero */}
      <div className="w-full max-w-[1500px] flex flex-col justify-start items-center gap-12 md:gap-48 overflow-hidden">
        <div className="self-stretch flex flex-col justify-center items-center gap-6">
          <div className="self-stretch flex flex-col justify-center items-center gap-4">
            <div className="self-stretch text-center text-black text-4xl md:text-6xl font-normal font-['Crimson_Text'] leading-[38px] md:leading-[54px]">
              Your Donations Maters
            </div>
            <div className="w-full md:w-96 text-center text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
              Every donation helps create a brighter future for those in need. Together, we make a difference!
            </div>
          </div>
        </div>

        <div className="self-stretch h-60 md:h-96 relative rounded-[30px] flex items-center justify-center">
          <div className="w-[907px] h-[644px] rounded-3xl border-2 border-white/50 overflow-hidden">
            <img
              className="w-[869.74px] h-[607.44px] relative"
              src="/donations/money.png"
              alt="Donations hero"
            />
          </div>
        </div>
      </div>

      {/* Bank details */}
      <div className="w-full max-w-[1200px] flex flex-col justify-start items-start">
        <div className="self-stretch pt-20 pb-14 border-t-[0.50px] border-gray-200 flex flex-col justify-start items-start gap-6">
          <div className="self-stretch md:pr-96 flex flex-col justify-start items-start gap-6">
            <div className="text-black text-4xl md:text-6xl font-normal font-['Crimson_Text'] leading-[38px] md:leading-[54px]">
              Support Our Cause
            </div>
            <div className="text-neutral-500 text-base font-normal font-['DM_Sans'] leading-5">
              Make a Difference Today. Donate via Bank Transfer
            </div>
          </div>

          <div className="self-stretch pt-10 inline-flex justify-start items-start gap-10 md:gap-20 flex-wrap content-start">
            {/* Domestic donations */}
            <div className="flex-1 min-w-64 pr-5 py-10 border-t border-gray-200 inline-flex flex-col justify-start items-start gap-6">
              <div className="self-stretch flex flex-col justify-start items-start gap-10">
                <div className="text-black text-2xl md:text-4xl font-normal font-['Crimson_Text'] leading-10">
                  Bank Account Details for Donations From Within India
                </div>

                <div className="self-stretch">
                  <div className="text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Account Holder&apos;s Name</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">
                    Dr. M. D. Sachidananda Murthy Memorial<br />Educational Trust
                  </div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Bank Name</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">State Bank of India</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Account Number</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">3496 1148 045</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Branch Name</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">SBI N R Mohalla</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">IFSC Code</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">SBIN0016499</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">MICR Code</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">570002016</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">PAN</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">AACTD2292H</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">12AA REG. NO.</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">12AA/2018-19/A/10233</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">80G REG. NO</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">80G/2018-19/A/10036</div>
                </div>
              </div>
            </div>

            {/* Overseas donations */}
            <div className="flex-1 min-w-64 pr-5 py-10 border-t border-gray-200 inline-flex flex-col justify-start items-start gap-6">
              <div className="self-stretch flex flex-col justify-start items-start gap-10">
                <div className="text-black text-2xl md:text-4xl font-normal font-['Crimson_Text'] leading-10">
                  Bank Account Details for Donations From Overseas
                </div>

                <div className="self-stretch">
                  <div className="text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Account Holder&apos;s Name</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">
                    SAS POORNA AROGYA<br />HEALTHCARE PVT LTD
                  </div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Bank Name</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Axis Bank Ltd</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Account Number</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">9200 2001 3628 100</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Branch Name</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">
                    Vijaynagar 2nd stage, Mysuru 017
                  </div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">IFSC Code</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">UTIB0004404</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">MICR Code</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">570211009</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Swift Code</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">AXISINBB151</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">PAN</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">AAPCS0883H</div>

                  <div className="mt-6 text-black text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">Corporate identity Number</div>
                  <div className="text-neutral-500 text-xl md:text-3xl font-normal font-['Crimson_Text'] leading-7">U851 00KA 2010 PTC0 5225</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer stripe is handled by shared Footer; nothing duplicated here */}
    </div>
  );
}
