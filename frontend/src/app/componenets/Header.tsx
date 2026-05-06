"use client"

import Link from "next/link"
import { useState } from "react"

const links = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="w-full border-b-2 border-gray-300">
      <nav className="mx-auto flex flex-col px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-bold text-gray-400 text-2xl">
            Games for Fun
          </Link>

          <button className="font-bold text-gray-400 sm:hidden" onClick={() => setIsOpen(!isOpen)}>
            Menu
          </button>
        </div>

        <div
          className={`mt-4 flex flex-col gap-4 sm:mt-0 sm:flex sm:flex-row ${
            isOpen ? "flex" : "hidden"
          }`}
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="font-bold text-gray-400">
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
