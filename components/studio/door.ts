// Project a hinged sheet of paper onto the wall, keeping its left edge fixed.
export function swingDoor(parts: Map<string, Element>, angle: number, handle: number) {
  function point(u:number, y:number) {
    const perspective = 1 / (1 - u * Math.sin(angle) * .19);
    return [128 + 272 * u * Math.cos(angle) * perspective,
            400 + (y - 400) * perspective];
  }
  function panel(id:string, left:number, top:number, right:number, bottom:number) {
    const corners = [point(left,top),point(right,top),point(right,bottom),point(left,bottom)];
    parts.get(id)!.setAttribute("d", "M"+corners.join("L")+"Z");
  }
  panel("leaf",0,164,1,634);
  panel("trim",.055,181,.945,617);
  panel("upper",.12,201,.88,374);
  panel("lower",.12,453,.88,596);
  const [x,y] = point(.87,415);
  parts.get("handle")!.setAttribute("transform",
    `translate(${x} ${y}) scale(${Math.cos(angle)} 1) rotate(${-handle*31})`);
}
