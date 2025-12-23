
export default function Divider() {
    return (
        <div className="relative my-10 overflow-hidden md:overflow-visible drop-shadow-[0_0_4px_#47D5A3]">
            <img
                src="/images/magic_divider.svg" alt="" aria-hidden="true"
                className=" pointer-events-none select-none block  w-[160vw] max-w-none relative left-1/2 -translate-x-1/2  md:w-full md:max-w-[960px] md:left-0 md:-translate-x-0  mx-auto opacity-90 " />
        </div>
    );
}
