import { makeAutoObservable, runInAction } from 'mobx'
import { ContactDto } from 'src/types/dto/ContactDto';
import { GroupContactsDto } from 'src/types/dto/GroupContactsDto';
import { FavoriteContactsDto } from 'src/types/dto/FavoriteContactsDto';
import { FETCH_PATHS } from 'src/constants/fetchPaths'
import { loadJSON } from 'src/lib/jsonUtilities'


interface ContactsStoreState {
  data: ContactDto[];
  isLoading: boolean;
  error: string | null;
  favorites: FavoriteContactsDto,  // Избранные контакты
}

export const initialStateContacts: ContactsStoreState = {
  data: [],
  isLoading: false,
  error: null,
  favorites: [],
}

interface GroupsStoreState {
  data: GroupContactsDto[];
  isLoading: boolean;
  error: string | null;
}

export const initialStateGroups: GroupsStoreState = {
  data: [],
  isLoading: false,
  error: null,
}


export const store = makeAutoObservable({
  contacts: initialStateContacts as ContactsStoreState,
  groups: initialStateGroups as GroupsStoreState,
  
  // Асинхр. запрос реализуется через генератор, чтобы mobx мог отследить изм-е хранилища и оповестить об этом наблюдателей
  // Альтернатива: обычный async/await, обернутый в mobx-action-ф-ю
  *fetchContacts() {
    store.contacts.isLoading = true;
    store.contacts.error = null;
    try {
      yield loadJSON(FETCH_PATHS.contacts).then(response => {
        const newData = response;
        runInAction(() => {
          store.contacts.data = newData;
          store.contacts.favorites = [newData[0].id, newData[1].id, newData[2].id, newData[3].id];  // список Избранных контактов всегда фиксированный
          store.contacts.isLoading = false;
        });
      });
    } catch(err) {
      store.contacts.isLoading = false;
      store.contacts.error = (err as Error).message;
    }

  },

  *fetchGroups() {
    store.groups.isLoading = true;
    store.groups.error = null;
    try {
      yield loadJSON(FETCH_PATHS.groups).then(response => {
        runInAction(() => {
          store.groups.data = response
          store.groups.isLoading = false;
        });
      });
    } catch(err) {
      store.groups.isLoading = false;
      store.groups.error = (err as Error).message;
    }

  },

})
