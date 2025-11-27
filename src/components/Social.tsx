import Link from "next/link";

import { FaGithub, FaLinkedinIn } from "react-icons/fa"

const socials = [
  {icon: <FaGithub />, path: ""},
  {icon: <FaLinkedinIn />, path: ""},
  {icon: <FaGithub />, path: ""},
  {icon: <FaGithub />, path: ""},
]

const Social = ({containerStyles, iconStyles} : {containerStyles: string, iconStyles: string}) => {

  return (
    <div className={containerStyles}>
      {socials.map((item, i) => {
        return (
          <Link href={item.path} className={iconStyles} key={i}>
            {item.icon}
          </Link>
        )
      })}
    </div>
  )
}

export default Social