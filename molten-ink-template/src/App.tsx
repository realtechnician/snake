import { useEffect, useState } from "react"
import { MoltenInkTemplate } from "@/components/ui/molten-ink-template"
import GrainDissolveDemo from "@/demos/grain-dissolve-demo"

/* Open /#grain-dissolve for the Grain Dissolve demo; anything else shows the Molten Ink template. */
const useHash = () => {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener("hashchange", onChange)
    return () => window.removeEventListener("hashchange", onChange)
  }, [])
  return hash
}

export default function App() {
  return useHash() === "#grain-dissolve" ? <GrainDissolveDemo /> : <MoltenInkTemplate />
}
