import logo from "../../assets/logo2.png";

const Header = () => {
  return (
    <header className="bg-gray-300 pt-10 pb-24 sm:pt-12 sm:pb-28">
      <div className="max-w-xl mx-auto flex justify-center items-center gap-2 sm:gap-3">
        {/* Logo */}
        <img
          src={logo}
          alt="Todo Logo"
          className="
            w-7 h-7
            sm:w-8 sm:h-8
            md:w-9 md:h-9
            object-contain
          "
        />

        {/* Text */}
        <h1
          className="
            font-bold
            leading-[140%]
            tracking-tight
            text-[32px]
            sm:text-[36px]
            md:text-[40px]
          "
        >
          <span className="text-sky-500">to</span>
          <span className="text-indigo-500">do</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;