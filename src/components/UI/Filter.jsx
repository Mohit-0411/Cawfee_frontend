import React from 'react'

const Filter = (props) => {
  return (

    <select
        aria-label={props.label}
        value={props.value}
        onChange={props.onChange}
        className={props.className}
      >
      {props.text}
      </select>
  )
}

export default Filter