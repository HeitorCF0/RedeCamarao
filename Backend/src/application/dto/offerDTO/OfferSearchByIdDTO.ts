import { OfferStatus } from '../../../domain/model/offer';
import { OfferPhotoSearchDTO } from '../offerPhotoDTO/OfferPhotoSearchDTO';

export class OfferSearchByIdDTO {

    id: string;
    userId: string;
    title: string;
    description: string;
    type: string | null;
    size: string;
    price: number;
    weight: number;
    minimumQuantity: number;
    maximumQuantity: number;
    location: string;
    startDate: Date;
    endDate: Date;
    status: OfferStatus;

    photos: OfferPhotoSearchDTO[];

    advertiser: {
        id: string;
        name: string;
        location: string | null;
    };
}