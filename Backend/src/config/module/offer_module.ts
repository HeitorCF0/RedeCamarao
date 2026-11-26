import { CreateOffer } from '../../application/usecase/offer/CreateOfferUseCase';
import { ListOffersByUserId } from '../../application/usecase/offer/ListOffersByUserIdUseCase';
import { UpdateOffer } from '../../application/usecase/offer/UpdateOfferUseCase';
import { SearchOffer } from '../../application/usecase/offer/SearchOfferUseCase';
import { DeleteOffer } from '../../application/usecase/offer/DeleteOfferUseCase';
import { OfferDAOMySQL } from '../../infra/bd/mySql/offer.MySQL.dao';
import { UserDAOMySQL } from '../../infra/bd/mySql/user.MySQL.dao';
import { OfferController } from '../../infra/web/express/controllers/offer.controller';
import { SearchOfferById } from '../../application/usecase/offer/SearchOfferByIdUseCase';

import { OfferPhotoDAOMySQL } from '../../infra/bd/mySql/offerPhoto.MySQL.dao';
const offerDAO = new OfferDAOMySQL();
const userDAO = new UserDAOMySQL();
const offerPhotoDAO = new OfferPhotoDAOMySQL();
const searchOfferById = new SearchOfferById(offerDAO, userDAO, offerPhotoDAO);

const createOffer = new CreateOffer(offerDAO, userDAO);

const listOffersByUserId = new ListOffersByUserId(offerDAO, userDAO);

const updateOffer = new UpdateOffer(offerDAO);

const searchOffer = new SearchOffer(offerDAO);

const deleteOffer = new DeleteOffer(offerDAO);

export const offerController = new OfferController(createOffer, listOffersByUserId, updateOffer, searchOffer, deleteOffer, searchOfferById);
