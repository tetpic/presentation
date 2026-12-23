import { encodeTtpc } from "./ttpc";

export async function downloadJSON(value: unknown, filename: string) {
  const blob=await encodeTtpc(value);
  const url=URL.createObjectURL(blob);
  const link=document.createElement("a");
  link.href=url;
  link.download=filename.replace(/\.ttpc$/i,"")+".ttpc";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(()=>URL.revokeObjectURL(url),1000);
}
