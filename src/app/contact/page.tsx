export const metadata = { title: "Contact Us | SMT Trust" };

export default function ContactPage() {
  return (
    <div className="w-full px-4 md:px-10 pb-5 relative bg-white inline-flex flex-col justify-start items-center overflow-hidden">
      {/* Hero */}
      <div className="self-stretch pb-28 flex flex-col justify-start items-center gap-16 md:gap-28">
        <div className="w-full max-w-[1500px] flex flex-col justify-start items-center gap-12 md:gap-48 overflow-hidden">
          <div className="self-stretch flex flex-col justify-center items-center gap-6">
            <div className="self-stretch flex flex-col justify-center items-center gap-4">
              <div className="self-stretch text-center text-black text-4xl md:text-6xl font-normal font-['Crimson_Text'] leading-[38px] md:leading-[54px]">
                Reach Out to SMT
              </div>
              <div className="w-full md:w-96 text-center text-neutral-500 text-base md:text-lg font-normal font-['Crimson_Text'] leading-5 md:leading-4">
                Have questions, ideas, or want to support our mission? Reach out and let’s make a difference together!
              </div>
            </div>
          </div>

          <div className="self-stretch h-60 md:h-96 relative rounded-[30px] flex items-center justify-center">
            <div className="w-[907px] h-[644px] rounded-3xl border-2 border-white/50 overflow-hidden flex items-center justify-center">
              <img
                className="w-[869.74px] h-[607.44px] rounded-3xl object-cover"
                src="/contact/call.png"
                alt="Contact hero"
              />
            </div>
          </div>
        </div>

        {/* Form + Contact info */}
        <div className="self-stretch md:h-[523px] inline-flex justify-center items-center gap-8 md:gap-10">
          {/* Form block */}
          <div className="flex-1 self-stretch max-w-[480px] inline-flex flex-col justify-start items-start">
            <div className="w-full flex-1 max-w-[720px] pl-6 md:pl-10 pr-4 py-4 bg-white rounded-3xl inline-flex justify-start items-start gap-6 md:gap-28">
              <form className="flex-1 self-stretch py-4 md:py-6 inline-flex flex-col justify-center items-start gap-6">
                <label className="w-full flex flex-col gap-2">
                  <span className="text-stone-500 text-sm font-medium font-['Inter']">Your Name</span>
                  <input
                    className="px-2 py-2.5 border-b border-stone-500 outline-none text-neutral-950 text-base font-medium font-['Inter'] bg-transparent"
                    placeholder="Your name"
                  />
                </label>

                <label className="w-full flex flex-col gap-2">
                  <span className="text-stone-400 text-sm font-medium font-['Inter']">Email ID</span>
                  <input
                    type="email"
                    className="px-2 py-2.5 border-b border-stone-400 outline-none text-neutral-800 placeholder-stone-400 text-base font-medium font-['Inter'] bg-transparent"
                    placeholder="you@company.com"
                  />
                </label>

                <label className="w-full flex flex-col gap-2">
                  <span className="text-stone-400 text-sm font-medium font-['Inter']">Phone number</span>
                  <input
                    className="px-2 py-2.5 border-b border-stone-400 outline-none text-neutral-800 placeholder-stone-400 text-base font-medium font-['Inter'] bg-transparent"
                    placeholder="Enter phone number"
                  />
                </label>

                <label className="w-full flex flex-col gap-2">
                  <span className="text-zinc-600 text-sm font-medium font-['Inter']">Message</span>
                  <textarea
                    className="h-28 px-2 py-2.5 border-b border-stone-400 outline-none text-neutral-800 placeholder-stone-400 text-base font-medium font-['Inter'] bg-transparent resize-none"
                    placeholder="Write your message here"
                  />
                </label>

                <button type="submit" className="w-full px-5 py-3.5 bg-yellow-800 rounded-full inline-flex justify-center items-center">
                  <span className="text-white text-sm font-bold font-['DM_Sans'] leading-5">Send Message</span>
                </button>
              </form>
            </div>
          </div>

          {/* Side contact card */}
          <div className="flex-1 self-stretch max-w-[480px] px-6 md:px-10 py-10 md:py-20 bg-yellow-800 rounded-3xl inline-flex flex-col justify-center items-start gap-8 md:gap-10 overflow-hidden">
            {/* Mail */}
            <div className="self-stretch flex flex-col justify-start items-start gap-2 md:gap-4">
              <div className="self-stretch">
                <div className="text-slate-100 text-lg md:text-xl font-medium font-['Inter']">Mail us</div>
                <div className="text-stone-200 text-sm font-normal font-['Inter']">Mail us your query - we&apos;ll reply within 48 hours</div>
              </div>
              <div className="inline-flex items-center gap-2">
                <div className="w-6 h-6 bg-zinc-300" />
                <div className="w-5 h-4 bg-white" />
                <a href="mailto:info@tiameds.ai" className="text-white text-base font-medium font-['Inter'] underline">
                  info@tiameds.ai
                </a>
              </div>
            </div>

            {/* Call */}
            <div className="self-stretch flex flex-col justify-start items-start gap-2 md:gap-4">
              <div className="self-stretch">
                <div className="text-slate-100 text-lg md:text-xl font-medium font-['Inter']">Call us</div>
                <div className="text-stone-200 text-sm font-normal font-['Inter']">Call our team Mon-Sat from 9am to 7pm</div>
              </div>
              <div className="inline-flex items-center gap-2 overflow-hidden">
                <div className="w-6 h-6" />
                <div className="w-4 h-4 bg-white" />
                <a href="tel:+918214280152" className="text-white text-base font-medium font-['Inter'] underline">
                  +91 821 428 0152
                </a>
              </div>
            </div>

            {/* Visit */}
            <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
              <div className="self-stretch">
                <div className="text-slate-100 text-lg md:text-xl font-medium font-['Inter']">Visit us</div>
                <div className="text-stone-200 text-sm font-normal font-['Inter']">Visit our office Mon-Sat from 9am to 8pm</div>
              </div>
              <div className="inline-flex items-start gap-2">
                <div className="w-6 h-6" />
                <div className="flex-1 text-white text-base font-medium font-['Inter'] underline">
                  Sy. No. 59, 2nd Floor, Dakshina Murthy Towers, Devanooru, Rajeevnagara 2nd Stage, Udayagiri, Mysore 570019.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer stripe is handled by shared Footer */}
    </div>
  );
}
