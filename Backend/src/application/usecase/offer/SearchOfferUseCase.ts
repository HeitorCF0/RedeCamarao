import { OfferDAOInterface, OfferFilters } from '../../../domain/interfaces/offer/OfferDAOInterface';
import { OfferSearchDTO } from '../../dto/offerDTO/OfferSearchDTO';
import { ApplicationError } from '../../errors/ApplicationError';
import { UseCase } from '../useCase';

export class SearchOffer
    implements UseCase<OfferFilters, OfferSearchDTO[]> {

    constructor(
        private readonly offerDAO: OfferDAOInterface) {}

    public async execute(filters: OfferFilters = {}): Promise<OfferSearchDTO[]> {
        if (
            filters.minPrice !== undefined &&
            filters.maxPrice !== undefined &&
            filters.minPrice > filters.maxPrice
        ) {
            throw new ApplicationError(
                'INVALID_DATA',
                'O preço mínimo não pode ser maior que o máximo'
            );
        }

        const offers = await this.offerDAO.search(filters);

        return offers.map((offer): OfferSearchDTO => ({
            id: offer.id,
            userId: offer.userId,
            title: offer.title,
            type: offer.type,
            size: offer.size,
            price: offer.price,
            weight: offer.weight,
            minimumQuantity: offer.minimumQuantity,
            maximumQuantity: offer.maximumQuantity,
            location: offer.location,
            startDate: offer.startDate,
            endDate: offer.endDate,
            status: offer.status
        }));
    }
}
