import React, {FC, useEffect, useState} from 'react';
import { observer } from 'mobx-react-lite';
import { store } from 'src/store';
import {Col, Row} from 'react-bootstrap';
import {useParams} from 'react-router-dom';
import {ContactDto} from 'src/types/dto/ContactDto';
import {ContactCard} from 'src/components/ContactCard';
import {Empty} from 'src/components/Empty';


export const ContactPage: FC = observer(() => {
  const contactsDataStore: ContactDto[] = store.contacts.data;

  const {contactId} = useParams<{ contactId: string }>();
  const [contact, setContact] = useState<ContactDto>();

  useEffect(() => {
    setContact(() => contactsDataStore.find(({id}) => id === contactId));
  }, [contactId, contactsDataStore]);

  return (
    <Row xxl={3}>
      <Col className={'mx-auto'}>
        {contact ? <ContactCard contact={contact} /> : <Empty />}
      </Col>
    </Row>
  );
});
