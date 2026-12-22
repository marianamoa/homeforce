import { useRef, useState, type MouseEvent } from "react"
import { MenuIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

type Props = { links: { href: string; label: string }[]; contactHref: string }

export default function MobileNav({ links, contactHref }: Props) {
  const [open, setOpen] = useState(false)
  const target = useRef<string | null>(null)
  // Radix locks scroll while open; jump to the section only after the sheet has closed.
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    target.current = e.currentTarget.getAttribute("href")
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg" className="size-11 rounded-full text-navy hover:bg-sand focus-visible:ring-ring" aria-label="Open menu">
          <MenuIcon className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        onCloseAutoFocus={(e) => {
          const href = target.current
          target.current = null
          if (!href) return
          e.preventDefault()
          location.hash = href
        }}
        className="w-[min(88vw,360px)] gap-0 bg-paper px-6 pt-16 pb-8">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Jump to a section of the page</SheetDescription>
        <nav aria-label="Page sections" className="flex flex-col">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={go}
              className="flex min-h-14 items-center border-b border-line font-display text-xl font-semibold text-navy no-underline hover:text-blue"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button asChild variant="brand" size="pill-lg" className="mt-8 w-full">
          <a href={contactHref} onClick={go}>Contact our sales team</a>
        </Button>
      </SheetContent>
    </Sheet>
  )
}
