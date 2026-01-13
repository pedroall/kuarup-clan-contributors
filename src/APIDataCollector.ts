import { ClashRoyaleAPI, IClanRiverRaceLog } from '@varandas/clash-royale-api'
import 'dotenv/config'

const token = process.env['TOKEN']
if(!token) throw new Error('Missing environment variable "token"')
const clanTag = process.env['CLAN_TAG']
if(!clanTag) throw new Error('Missing environment variable "token"')

const client = new ClashRoyaleAPI(token, process.env['PROXY'])

export class APIDataCollector {
    client: ClashRoyaleAPI
    APIData: IClanRiverRaceLog
    constructor() {
        this.client = client
        this.APIData = []
    }

    async collect() {
        const data: IClanRiverRaceLog = (await client.getClanRiverRaceLog({
            tag: clanTag as string,
            limit: 10
        })).items
        this.APIData = data
        return data
    }
}
