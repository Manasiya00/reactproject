import React from 'react'
import { useParams } from 'react-router-dom'

function ProductDetail() {
    let { id } = useParams
    return (
        <div>
            <h1>
                Product Detail components
            </h1>
        </div>
    )
}

export default ProductDetail