import React from 'react';
import { observer } from 'mobx-react-lite';
import { store } from 'src/store';
import {Col, Row} from 'react-bootstrap';
import {GroupContactsCard} from 'src/components/GroupContactsCard';
import { GroupContactsDto } from 'src/types/dto/GroupContactsDto';


export const GroupListPage = observer(() => {
  
  const groupsDataStore: GroupContactsDto[] = store.groups.data;
  const isLoading = store.groups.isLoading;
  const error = store.groups.error;


  if (isLoading)
    return <>Загрузка групп...</>
  if (!!error)
    return <>Ошибка при загрузке групп</>

  return (
    <Row xxl={4}>
      {groupsDataStore.map((groupContacts) => (
        <Col key={groupContacts.id}>
          <GroupContactsCard groupContacts={groupContacts} withLink />
        </Col>
      ))}
    </Row>
  );
})
