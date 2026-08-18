// import { PlusIcon } from "@animateicons/react/lucide";
import github from "../assets/github.png";
import linkdin from "../assets/linkdin.png";
import { LinkedinIcon } from "./Linkedin";
import { GithubIcon } from "./GithubIcon";

function Navbar() {
  
  return (
    <nav className="bg-black/40 backdrop-blur-md border-b border-white/10 text-white sticky top-0 z-10">
      <div className="gap-4 md:max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
      <div className="flex md:flex items-center gap-2">
          <span className="text-2xl">🔐</span>
          <h1 className="text-2xl font-bold">
          Pass<span className="text-green-400">Vault</span>
          </h1>
        </div>

        {/* Links */}
        {/* <ul className="hidden md:flex gap-8 font-medium">
          <li className="hover:text-green-400 cursor-pointer transition">
            Home
          </li>
          <li className="hover:text-green-400 cursor-pointer transition">
            Passwords
          </li>
          <li className="hover:text-green-400 cursor-pointer transition">
            Generator
          </li>
          <li className="hover:text-green-400 cursor-pointer transition">
            About
          </li>
        </ul> */}

        <div className="flex justify-center items-center gap-5">
          <a className="flex gap-2 justify-center items-center"
           href="https://github.com/">
          {/* <img className="h-7 w-7 invert cursor-pointer"
           src={github}/> */}
           <GithubIcon size={22} />
           <span className="hidden md:inline text-lg"
           >GitHub</span>
           </a>
      
          <a className="flex gap-2 justify-center items-center "
           href="https://www.linkedin.com">
          {/* <img className="h-7 w-7 invert cursor-pointer"
           src={linkdin}/> */}
           <LinkedinIcon size={22} />
           <span className="hidden md:inline text-lg"
           >Linkdin</span>
           </a>
        </div>

      
      </div>
    </nav>

  
  );
}

export default Navbar;
