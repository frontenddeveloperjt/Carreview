import React from 'react'
import { Link } from 'react-router-dom'

export default function ModelsList(){
  // placeholder list
  const models = [
    {name: 'BMW M3', slug: 'bmw-m3'},
    {name: 'BMW i8', slug: 'bmw-i8'}
  ]

  return (
    <section className="page models-list">
      <h2>Models</h2>
      <ul>
        {models.map(m=> (
          <li key={m.slug}><Link to={`/models/${m.slug}`}>{m.name}</Link></li>
        ))}
      </ul>
    </section>
  )
}
