import React from 'react'

export const Image = ({ imgsrc, imgAlt, className }) => {
  return (
  <img className={`${className}`} src={imgsrc} alt={imgAlt} />
  )
}
