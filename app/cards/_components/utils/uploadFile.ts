import { decodeTtpc } from "./ttpc";

export async function uploadFile(): Promise<any> {
  return new Promise((resolve,reject)=>{
    const input=document.createElement("input");
    input.type="file";
    input.accept=".ttpc,application/octet-stream";
    input.onchange=async()=>{
      const file=input.files?.[0];
      if(!file) {reject(new Error("Файл не выбран."));return}
      if(file.size>16*1024*1024) {reject(new Error("Файл слишком большой."));return}
      try {
        const result=await decodeTtpc(new Uint8Array(await file.arrayBuffer()));
        if(!result || typeof result!=="object" || Array.isArray(result)) throw new Error("Неверная структура файла.");
        resolve(result);
      } catch(error) {
        reject(error instanceof Error?error:new Error("Не удалось прочитать файл."));
      }
    };
    input.oncancel=()=>reject(new Error("Файл не выбран."));
    input.click();
  });
}
