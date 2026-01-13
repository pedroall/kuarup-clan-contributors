import { Converter } from './converter'

async function main() {
    const converter = new Converter()
    await converter.convert()
}

main()
