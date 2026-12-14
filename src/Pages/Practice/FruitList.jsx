import React from 'react'

function FruitList() {
    let flowers = ['Rose', 'Jasmin', 'Lotus', 'Sunflower', 'Lily'];
  return (
    <div>
      <ul>
        {
        flowers.map((flower) => (
            <li>{flower}</li>
            )
        )
        }
      </ul>
    </div>
  )
}

export default FruitList
