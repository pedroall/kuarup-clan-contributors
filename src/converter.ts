import xlsx from 'xlsx'
import { Mapper } from './mapper'

export class Converter {
    mapper: Mapper
    constructor() {
        this.mapper = new Mapper()
    }
    async convert() {
        await this.mapper.map()
        const data = this.mapper.contributors
        const seasons = this.mapper.seasons
        const contributors = Object.entries(data).map(([name, value]) => {
            const obj: {
                [key: string]: string | number
            } = {
                'Nome': name,
                ...value
            }

            seasons.forEach(season => {
                if(!obj[season]) {
                    obj[season] = 0
                }
            })

            return obj
        }).sort(
            (contributor, x)  => {
                return Object.values(
                        x
                ).reduce(
                    (
                        total,
                        value
                    ) => {
                            return (typeof value == 'number') && (typeof total == 'number') ? total + value : total
                        }, 0
                ) as number - (Object.values(
                    contributor
                ).reduce(
                    (
                        total,
                        value
                    ) => {
                        return (typeof value == 'number') && (typeof total == 'number') ? total + value : total
                    }, 0
                ) as number)
            }
        )

        const worksheet = xlsx.utils.json_to_sheet(contributors, { header: ["Nome", ...seasons]})
        const workbook = xlsx.utils.book_new()
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Sorteio')
        xlsx.writeFile(workbook, 'sorteio.xlsx')
    }
}
