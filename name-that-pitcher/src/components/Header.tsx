// @ts-ignore
import '../styles/Buttons.css'
import hat from '../assets/Hat.png'
import {Settings, CircleQuestionMark} from 'lucide-react'
import { FaGithub } from 'react-icons/fa';
import {useContext} from "react";
import {AppContext} from "../App.tsx";


function Header() {
    const {setInfo} = useContext(AppContext)

  return (
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 dark:bg-gray-900/80 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            <div className="flex-shrink-0 flex items-center gap-2">
              <img src={hat} width={30} height={30} alt={"hat logo"}/>
              <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">We Want a Pitcher</span>
            </div>

            <div className="flex">
                <button className={"headerButton"} onClick={() => setInfo(true)}>
                    <CircleQuestionMark size={25}/>
                </button>
                <a className={"headerButton"} href={"https://colinherbs13.github.io"} target="_blank" rel="noopener noreferrer">
                    <FaGithub size={25}/>
                </a>
            </div>
          </div>
        </div>
      </header>
  )
};

export default Header;