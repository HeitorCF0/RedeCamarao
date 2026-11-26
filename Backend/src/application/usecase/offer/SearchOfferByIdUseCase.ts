import { OfferDAOInterface } from '../../../domain/interfaces/offer/OfferDAOInterface';
import { UserDAOInterface } from '../../../domain/interfaces/user/UserDAOInterface';
import { OfferPhotoDAOInterface } from '../../../domain/interfaces/offerPhoto/OfferPhotoDAOInterface';
import { OfferSearchByIdDTO } from '../../dto/offerDTO/OfferSearchByIdDTO';
import { OfferPhotoSearchDTO } from '../../dto/offerPhotoDTO/OfferPhotoSearchDTO';
import { ApplicationError } from '../../errors/ApplicationError';
import { UseCase } from '../useCase';

export class SearchOfferById implements UseCase<string, OfferSearchByIdDTO> {
    constructor(
        private readonly offerDAO: OfferDAOInterface,
        private readonly userDAO: UserDAOInterface,
        private readonly offerPhotoDAO: OfferPhotoDAOInterface
    ) {}

    public async execute(id: string): Promise<OfferSearchByIdDTO> {

        const offer = await this.offerDAO.searchById(id);

        if (!offer) {
            throw new ApplicationError('OFFER_NOT_FOUND','Oferta não encontrada')}

        const user = await this.userDAO.searchById(offer.userId);

        if (!user) {
            throw new ApplicationError('USER_NOT_FOUND','Produtor não encontrado');}

        const photos =
            await this.offerPhotoDAO.searchByOfferId(id);

        return {
            id: offer.id,
            userId: offer.userId,
            title: offer.title,
            description: offer.description,
            type: offer.type,
            size: offer.size,
            price: offer.price,
            weight: offer.weight,
            minimumQuantity: offer.minimumQuantity,
            maximumQuantity: offer.maximumQuantity,
            location: offer.location,
            startDate: offer.startDate,
            endDate: offer.endDate,
            status: offer.status,

            photos: photos.map(OfferPhotoSearchDTO.fromModel),

            advertiser: {
                id: user.id,
                name: user.name,
                location: user.location
            }
        };
    }
}