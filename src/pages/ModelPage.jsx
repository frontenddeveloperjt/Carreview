import React from 'react'
import { useParams } from 'react-router-dom'

export default function ModelPage(){
  const { slug } = useParams()

  return (
    <section className="page model-page">
      <h2>{slug}</h2>
      <div className="hero">Hero image placeholder</div>
      <div className="specs">Specs placeholder</div>
      <div className="gallery">Gallery placeholder</div>
      <div className="soundcheck">Soundcheck placeholder (audio player)</div>
    </section>
  )
}
