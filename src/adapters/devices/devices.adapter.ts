import {DeviceGet} from "@/src/types/devices";
import { SeriesTypeGet } from "@/src/types/series";

export const getDevicesAdapter = (items: DeviceGet[]): DeviceGet[] => {
    if (!items || !Array.isArray(items)) return [];
    return items.map(item => ({
        id: item.id,
        title: item.title,
        topic: item.topic,
        status: item.status,
        serial: item.serial,
        seriesTypeId: item.seriesTypeId,
        userId: item.userId,
        seriesType: item.seriesType,
    }))
};

export const getSeriesTypeAdapter = (seriesType: SeriesTypeGet): SeriesTypeGet => {
    return {
        id: seriesType.id,
        title: seriesType.title,
        description: seriesType.description,
        pressure: seriesType.pressure || false,
        valve: seriesType.valve || false,
        caudal: seriesType.caudal || false,
        level: seriesType.level || false,
        pump: seriesType.pump || false,
        turnOnCommand: seriesType.turnOnCommand || '',
        turnOffCommand: seriesType.turnOffCommand || '',
    };
}