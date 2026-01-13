import { IClanRiverRaceLog } from '@varandas/clash-royale-api'
import { APIDataCollector } from './APIDataCollector'

export interface IClanContributors {
    [name: string]: {
        [season: string]: number
    }
}

export class Mapper {
    dataCollector: APIDataCollector
    APIData: IClanRiverRaceLog
    seasons: string[]
    contributors: IClanContributors
    constructor() {
        this.dataCollector = new APIDataCollector()
        this.APIData = []
        this.seasons = []
        this.contributors = {}
    }
    async map() {
        await this.dataCollector.collect()
        const data = this.APIData = this.dataCollector.APIData
        this.mapSeasons(data)
        this.mapContributors(data)
    }

    mapSeasons(data: IClanRiverRaceLog) {
        data.forEach(finish => {
            const identificator = `${finish.seasonId}_${finish.sectionIndex}`
            if(!this.seasons.find(season => season == identificator))
                this.seasons.push(identificator)
        })
    }

    mapContributors(data: IClanRiverRaceLog) {
        data.forEach(finish => {
            const identificator = `${finish.seasonId}_${finish.sectionIndex}`
            finish.standings.forEach(standing => {
                standing.clan.participants.forEach(participant => {
                    this.contributors[participant.name] ? this.contributors[participant.name][identificator] = participant.fame : this.contributors[participant.name] = { [identificator]: participant.fame }
                })
            })
        })
    }
}
