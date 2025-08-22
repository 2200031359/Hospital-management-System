import React from 'react'
export default function Card({ title, children, footer }){
  return (
    <section className="card">
      {title && <h3 style={{marginTop:0}}>{title}</h3>}
      <div>{children}</div>
      {footer}
    </section>
  )
}
