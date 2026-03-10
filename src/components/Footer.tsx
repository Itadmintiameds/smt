export default function Footer() {
  return (
    <footer className="w-full flex justify-center bg-white">
      <div className="w-full max-w-[1500px] pt-10 pb-5 border-t border-white flex flex-col justify-end items-start gap-20 px-4 md:px-0">
        <div className="h-10 inline-flex justify-between items-center w-full">
          <div className="flex items-center gap-7">
            <div className="text-center text-black text-sm font-bold font-['DM_Sans'] leading-5">SAV</div>
            <div className="text-center text-black text-sm font-bold font-['DM_Sans'] leading-5">Blood Bank</div>
            <div className="text-center text-black text-sm font-bold font-['DM_Sans'] leading-5">Contact Us</div>
            <div className="text-center text-black text-sm font-bold font-['DM_Sans'] leading-5">Donations</div>
          </div>
        </div>

        <div className="inline-flex justify-start items-end gap-10 w-full">
          <img src="/header/logo.png" className="w-12 h-14" />
          <div className="justify-center text-lime-800 text-xs font-normal font-['Roboto_Mono'] leading-4">All Rights Reserved</div>
        </div>
      </div>
    </footer>
  );
}
