const MAGIC = [0x54, 0x54, 0x50, 0x43]; // TTPC
const VERSION = 1;
const HEADER_SIZE = 8;
const MAX_FILE_SIZE = 16 * 1024 * 1024;
const MAX_JSON_SIZE = 32 * 1024 * 1024;

export async function encodeTtpc(value: unknown): Promise<Blob> {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  if(bytes.length>MAX_JSON_SIZE) throw new Error("Файл слишком большой.");
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("gzip"));
  const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
  const result = new Uint8Array(HEADER_SIZE+compressed.length);
  result.set(MAGIC);
  result[4]=VERSION;
  new DataView(result.buffer).setUint16(5,HEADER_SIZE);
  result[7]=0;
  result.set(compressed,HEADER_SIZE);
  return new Blob([result],{type:"application/octet-stream"});
}

export async function decodeTtpc(bytes: Uint8Array): Promise<unknown> {
  if(bytes.length>MAX_FILE_SIZE) throw new Error("Файл слишком большой.");
  const hasMagic = MAGIC.every((byte,index)=>bytes[index]===byte);
  if(!hasMagic) throw new Error("Это не файл .ttpc.");
  if(bytes.length<HEADER_SIZE) throw new Error("Файл .ttpc повреждён.");
  if(bytes[4]!==VERSION) throw new Error(`Неизвестная версия файла .ttpc: ${bytes[4]}.`);
  const headerSize=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint16(5);
  if(headerSize!==HEADER_SIZE || bytes[7]!==0) throw new Error("Неверный заголовок файла .ttpc.");
  if(typeof DecompressionStream==="undefined") throw new Error("Браузер не поддерживает распаковку .ttpc.");
  const compressed=bytes.slice(headerSize);
  const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"));
  const reader=stream.getReader();
  const chunks: Uint8Array[]=[];
  let total=0;
  try {
    while(true) {
      const {done,value}=await reader.read();
      if(done) break;
      total+=value.length;
      if(total>MAX_JSON_SIZE) {
        await reader.cancel();
        throw new Error("Распакованный файл слишком большой.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const decoded=new Uint8Array(total);
  let offset=0;
  for(const chunk of chunks) { decoded.set(chunk,offset); offset+=chunk.length; }
  return JSON.parse(new TextDecoder().decode(decoded));
}

