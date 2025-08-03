import React, {useEffect, useState} from 'react';
import { observer } from 'mobx-react-lite';
import { store } from 'src/store';
import {Col, Row} from 'react-bootstrap';
import {ContactCard} from 'src/components/ContactCard';
import {ContactDto} from 'src/types/dto/ContactDto';
import { FavoriteContactsDto } from 'src/types/dto/FavoriteContactsDto';


export const FavoritListPage = observer(() => {
  const [contacts, setContacts] = useState<ContactDto[]>([])
  const contactsDataStore: ContactDto[] = store.contacts.data;
  const favoritesDataStore: FavoriteContactsDto = store.contacts.favorites;

  
  useEffect(() => {
    setContacts(() => contactsDataStore.filter(({id}) => favoritesDataStore.includes(id)));
  }, [contactsDataStore, favoritesDataStore])
  return (
    <Row xxl={4} className="g-4">
      {contacts.map((contact) => (
        <Col key={contact.id}>
          <ContactCard contact={contact} withLink />
        </Col>
      ))}
    </Row>
  );
})
