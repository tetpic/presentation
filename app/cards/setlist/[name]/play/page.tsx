'use client'
import CardsLayout from '../../../_components/Layout/layout'

export default function Play({params}:{params:{name:string}}) {
  return <CardsLayout key={params.name} setName={params.name}/>;
}
