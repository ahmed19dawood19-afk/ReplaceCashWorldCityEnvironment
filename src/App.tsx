import { useEffect } from 'react'
import * as THREE from 'three'
import { STAGE_HTML } from './cashworld/markup'
import './cashworld/cashworld.css'

const BASE = import.meta.env.BASE_URL
// The isometric city image is stored locally so it never disappears on reload.
const CITY_IMG = `${BASE}cashworld/thirvive-city.jpg`

export default function App() {
  useEffect(() => {
    const w = window as unknown as Record<string, unknown>
    if (w.__cashWorldLoaded) return
    w.__cashWorldLoaded = true
    w.THREE = THREE
    w.CW_CITY_IMG = CITY_IMG
    document.title = 'Thirvive · Cash World'
    // The Cash World engine is a classic (non-module) script ported from prototype 19.
    const s = document.createElement('script')
    s.src = `${BASE}cashworld/app.js`
    document.body.appendChild(s)
  }, [])

  return <div dangerouslySetInnerHTML={{ __html: STAGE_HTML }} />
}
