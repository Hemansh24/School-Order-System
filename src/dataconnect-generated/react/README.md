# Generated React README
This README will guide you through the process of using the generated React SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `JavaScript README`, you can find it at [`dataconnect-generated/README.md`](../README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

You can use this generated SDK by importing from the package `@dataconnect/generated/react` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#react).

# Table of Contents
- [**Overview**](#generated-react-readme)
- [**TanStack Query Firebase & TanStack React Query**](#tanstack-query-firebase-tanstack-react-query)
  - [*Package Installation*](#installing-tanstack-query-firebase-and-tanstack-react-query-packages)
  - [*Configuring TanStack Query*](#configuring-tanstack-query)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListOrganisations*](#listorganisations)
  - [*SearchOrganisations*](#searchorganisations)
  - [*GetOrganisationByPrCode*](#getorganisationbyprcode)
  - [*ListBooksellerDiscounts*](#listbooksellerdiscounts)
  - [*ListBooksellers*](#listbooksellers)
  - [*GetBooksellerByCode*](#getbooksellerbycode)
  - [*ListItems*](#listitems)
  - [*GetItemByCode*](#getitembycode)
  - [*ListBooksellerSchoolMapping*](#listbooksellerschoolmapping)
  - [*ListSharedSchoolGroups*](#listsharedschoolgroups)
  - [*ListSharedSchoolGroupLocations*](#listsharedschoolgrouplocations)
  - [*ListSharedChristianGroups*](#listsharedchristiangroups)
  - [*ListSharedPreBooksellers*](#listsharedprebooksellers)
  - [*ListSharedVendors*](#listsharedvendors)
  - [*ListSharedVendorSchools*](#listsharedvendorschools)
  - [*ListSharedPtCodeUsageHistory*](#listsharedptcodeusagehistory)
  - [*ListSharedExecutives*](#listsharedexecutives)
  - [*ListSharedSchoolExecutiveDefaults*](#listsharedschoolexecutivedefaults)
  - [*ListSharedSchoolWiseDiscounts*](#listsharedschoolwisediscounts)
  - [*ListSharedBooksellerExecutiveKeys*](#listsharedbooksellerexecutivekeys)
  - [*ListSharedChristianIncumbents*](#listsharedchristianincumbents)
  - [*ListSharedOrderSchoolExecutives*](#listsharedorderschoolexecutives)
- [**Mutations**](#mutations)
  - [*SetBooksellerActualDiscount*](#setbookselleractualdiscount)
  - [*UpsertChristianGroup*](#upsertchristiangroup)
  - [*SetChristianGroupActive*](#setchristiangroupactive)
  - [*UpsertPreBookseller*](#upsertprebookseller)
  - [*UpsertSharedSchoolGroup*](#upsertsharedschoolgroup)
  - [*UpsertSharedSchoolGroupLocation*](#upsertsharedschoolgrouplocation)
  - [*UpsertSharedVendor*](#upsertsharedvendor)
  - [*UpsertSharedVendorSchool*](#upsertsharedvendorschool)
  - [*UpsertSharedPtCodeUsageHistory*](#upsertsharedptcodeusagehistory)
  - [*UpsertSharedExecutive*](#upsertsharedexecutive)
  - [*UpsertSharedSchoolExecutiveDefault*](#upsertsharedschoolexecutivedefault)
  - [*UpsertSharedOrderSchoolExecutive*](#upsertsharedorderschoolexecutive)
  - [*UpsertSharedBooksellerExecutive*](#upsertsharedbooksellerexecutive)
  - [*UpsertSharedSchoolWiseDiscount*](#upsertsharedschoolwisediscount)
  - [*DeleteSharedBooksellerExecutive*](#deletesharedbooksellerexecutive)
  - [*UpsertSharedChristianIncumbent*](#upsertsharedchristianincumbent)

# TanStack Query Firebase & TanStack React Query
This SDK provides [React](https://react.dev/) hooks generated specific to your application, for the operations found in the connector `example`. These hooks are generated using [TanStack Query Firebase](https://react-query-firebase.invertase.dev/) by our partners at Invertase, a library built on top of [TanStack React Query v5](https://tanstack.com/query/v5/docs/framework/react/overview).

***You do not need to be familiar with Tanstack Query or Tanstack Query Firebase to use this SDK.*** However, you may find it useful to learn more about them, as they will empower you as a user of this Generated React SDK.

## Installing TanStack Query Firebase and TanStack React Query Packages
In order to use the React generated SDK, you must install the `TanStack React Query` and `TanStack Query Firebase` packages.
```bash
npm i --save @tanstack/react-query @tanstack-query-firebase/react
```
```bash
npm i --save firebase@latest # Note: React has a peer dependency on ^11.3.0
```

You can also follow the installation instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#tanstack-install), or the [TanStack Query Firebase documentation](https://react-query-firebase.invertase.dev/react) and [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/installation).

## Configuring TanStack Query
In order to use the React generated SDK in your application, you must wrap your application's component tree in a `QueryClientProvider` component from TanStack React Query. None of your generated React SDK hooks will work without this provider.

```javascript
import { QueryClientProvider } from '@tanstack/react-query';

// Create a TanStack Query client instance
const queryClient = new QueryClient()

function App() {
  return (
    // Provide the client to your App
    <QueryClientProvider client={queryClient}>
      <MyApplication />
    </QueryClientProvider>
  )
}
```

To learn more about `QueryClientProvider`, see the [TanStack React Query documentation](https://tanstack.com/query/latest/docs/framework/react/quick-start) and the [TanStack Query Firebase documentation](https://invertase.docs.page/tanstack-query-firebase/react#usage).

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`.

You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#emulator-react-angular).

```javascript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) using the hooks provided from your generated React SDK.

# Queries

The React generated SDK provides Query hook functions that call and return [`useDataConnectQuery`](https://react-query-firebase.invertase.dev/react/data-connect/querying) hooks from TanStack Query Firebase.

Calling these hook functions will return a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and the most recent data returned by the Query, among other things. To learn more about these hooks and how to use them, see the [TanStack Query Firebase documentation](https://react-query-firebase.invertase.dev/react/data-connect/querying).

TanStack React Query caches the results of your Queries, so using the same Query hook function in multiple places in your application allows the entire application to automatically see updates to that Query's data.

Query hooks execute their Queries automatically when called, and periodically refresh, unless you change the `queryOptions` for the Query. To learn how to stop a Query from automatically executing, including how to make a query "lazy", see the [TanStack React Query documentation](https://tanstack.com/query/latest/docs/framework/react/guides/disabling-queries).

To learn more about TanStack React Query's Queries, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/guides/queries).

## Using Query Hooks
Here's a general overview of how to use the generated Query hooks in your code:

- If the Query has no variables, the Query hook function does not require arguments.
- If the Query has any required variables, the Query hook function will require at least one argument: an object that contains all the required variables for the Query.
- If the Query has some required and some optional variables, only required variables are necessary in the variables argument object, and optional variables may be provided as well.
- If all of the Query's variables are optional, the Query hook function does not require any arguments.
- Query hook functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.
- Query hooks functions can be called with or without passing in an `options` argument of type `useDataConnectQueryOptions`. To learn more about the `options` argument, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/guides/query-options).
  - ***Special case:***  If the Query has all optional variables and you would like to provide an `options` argument to the Query hook function without providing any variables, you must pass `undefined` where you would normally pass the Query's variables, and then may provide the `options` argument.

Below are examples of how to use the `example` connector's generated Query hook functions to execute each Query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#operations-react-angular).

## ListOrganisations
You can execute the `ListOrganisations` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListOrganisations(dc: DataConnect, vars?: ListOrganisationsVariables, options?: useDataConnectQueryOptions<ListOrganisationsData>): UseDataConnectQueryResult<ListOrganisationsData, ListOrganisationsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListOrganisations(vars?: ListOrganisationsVariables, options?: useDataConnectQueryOptions<ListOrganisationsData>): UseDataConnectQueryResult<ListOrganisationsData, ListOrganisationsVariables>;
```

### Variables
The `ListOrganisations` Query has an optional argument of type `ListOrganisationsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListOrganisationsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListOrganisations` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListOrganisations` Query is of type `ListOrganisationsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListOrganisationsData {
  organisations: ({
    id: Int64String;
    groupCode?: string | null;
    ptCode?: string | null;
    prCode: string;
    organisationName: string;
    address?: string | null;
    district?: string | null;
    state?: string | null;
    pinCode?: string | null;
    phone?: string | null;
    email?: string | null;
    website?: string | null;
    actionStatus?: string | null;
    remark?: string | null;
    academicYear?: string | null;
    strength?: number | null;
    boardType?: string | null;
    sessionStartFrom?: DateString | null;
    minorityType?: string | null;
    saturdayStatus?: string | null;
    workingStatus?: boolean | null;
  } & Organisation_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListOrganisations`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListOrganisationsVariables } from '@dataconnect/generated';
import { useListOrganisations } from '@dataconnect/generated/react'

export default function ListOrganisationsComponent() {
  // The `useListOrganisations` Query hook has an optional argument of type `ListOrganisationsVariables`:
  const listOrganisationsVars: ListOrganisationsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListOrganisations(listOrganisationsVars);
  // Variables can be defined inline as well.
  const query = useListOrganisations({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListOrganisationsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListOrganisations();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListOrganisations(dataConnect, listOrganisationsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListOrganisations(listOrganisationsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListOrganisations(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListOrganisations(dataConnect, listOrganisationsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.organisations);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## SearchOrganisations
You can execute the `SearchOrganisations` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useSearchOrganisations(dc: DataConnect, vars?: SearchOrganisationsVariables, options?: useDataConnectQueryOptions<SearchOrganisationsData>): UseDataConnectQueryResult<SearchOrganisationsData, SearchOrganisationsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useSearchOrganisations(vars?: SearchOrganisationsVariables, options?: useDataConnectQueryOptions<SearchOrganisationsData>): UseDataConnectQueryResult<SearchOrganisationsData, SearchOrganisationsVariables>;
```

### Variables
The `SearchOrganisations` Query has an optional argument of type `SearchOrganisationsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface SearchOrganisationsVariables {
  prCode?: string | null;
  organisationName?: string | null;
  district?: string | null;
  state?: string | null;
  actionStatus?: string | null;
  workingStatus?: boolean | null;
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `SearchOrganisations` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `SearchOrganisations` Query is of type `SearchOrganisationsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface SearchOrganisationsData {
  organisations: ({
    id: Int64String;
    prCode: string;
    organisationName: string;
    district?: string | null;
    state?: string | null;
    pinCode?: string | null;
    phone?: string | null;
    email?: string | null;
    website?: string | null;
    actionStatus?: string | null;
    workingStatus?: boolean | null;
  } & Organisation_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `SearchOrganisations`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, SearchOrganisationsVariables } from '@dataconnect/generated';
import { useSearchOrganisations } from '@dataconnect/generated/react'

export default function SearchOrganisationsComponent() {
  // The `useSearchOrganisations` Query hook has an optional argument of type `SearchOrganisationsVariables`:
  const searchOrganisationsVars: SearchOrganisationsVariables = {
    prCode: ..., // optional
    organisationName: ..., // optional
    district: ..., // optional
    state: ..., // optional
    actionStatus: ..., // optional
    workingStatus: ..., // optional
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useSearchOrganisations(searchOrganisationsVars);
  // Variables can be defined inline as well.
  const query = useSearchOrganisations({ prCode: ..., organisationName: ..., district: ..., state: ..., actionStatus: ..., workingStatus: ..., limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `SearchOrganisationsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useSearchOrganisations();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useSearchOrganisations(dataConnect, searchOrganisationsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useSearchOrganisations(searchOrganisationsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useSearchOrganisations(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useSearchOrganisations(dataConnect, searchOrganisationsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.organisations);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetOrganisationByPrCode
You can execute the `GetOrganisationByPrCode` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetOrganisationByPrCode(dc: DataConnect, vars: GetOrganisationByPrCodeVariables, options?: useDataConnectQueryOptions<GetOrganisationByPrCodeData>): UseDataConnectQueryResult<GetOrganisationByPrCodeData, GetOrganisationByPrCodeVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetOrganisationByPrCode(vars: GetOrganisationByPrCodeVariables, options?: useDataConnectQueryOptions<GetOrganisationByPrCodeData>): UseDataConnectQueryResult<GetOrganisationByPrCodeData, GetOrganisationByPrCodeVariables>;
```

### Variables
The `GetOrganisationByPrCode` Query requires an argument of type `GetOrganisationByPrCodeVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetOrganisationByPrCodeVariables {
  prCode: string;
}
```
### Return Type
Recall that calling the `GetOrganisationByPrCode` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetOrganisationByPrCode` Query is of type `GetOrganisationByPrCodeData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface GetOrganisationByPrCodeData {
  organisations: ({
    id: Int64String;
    prCode: string;
    groupCode?: string | null;
    ptCode?: string | null;
    organisationName: string;
    address?: string | null;
    district?: string | null;
    state?: string | null;
    pinCode?: string | null;
    phone?: string | null;
    email?: string | null;
    website?: string | null;
    actionStatus?: string | null;
    remark?: string | null;
    academicYear?: string | null;
    strength?: number | null;
    boardType?: string | null;
    sessionStartFrom?: DateString | null;
    minorityType?: string | null;
    saturdayStatus?: string | null;
    workingStatus?: boolean | null;
  } & Organisation_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetOrganisationByPrCode`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetOrganisationByPrCodeVariables } from '@dataconnect/generated';
import { useGetOrganisationByPrCode } from '@dataconnect/generated/react'

export default function GetOrganisationByPrCodeComponent() {
  // The `useGetOrganisationByPrCode` Query hook requires an argument of type `GetOrganisationByPrCodeVariables`:
  const getOrganisationByPrCodeVars: GetOrganisationByPrCodeVariables = {
    prCode: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetOrganisationByPrCode(getOrganisationByPrCodeVars);
  // Variables can be defined inline as well.
  const query = useGetOrganisationByPrCode({ prCode: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetOrganisationByPrCode(dataConnect, getOrganisationByPrCodeVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetOrganisationByPrCode(getOrganisationByPrCodeVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetOrganisationByPrCode(dataConnect, getOrganisationByPrCodeVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.organisations);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListBooksellerDiscounts
You can execute the `ListBooksellerDiscounts` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListBooksellerDiscounts(dc: DataConnect, vars?: ListBooksellerDiscountsVariables, options?: useDataConnectQueryOptions<ListBooksellerDiscountsData>): UseDataConnectQueryResult<ListBooksellerDiscountsData, ListBooksellerDiscountsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListBooksellerDiscounts(vars?: ListBooksellerDiscountsVariables, options?: useDataConnectQueryOptions<ListBooksellerDiscountsData>): UseDataConnectQueryResult<ListBooksellerDiscountsData, ListBooksellerDiscountsVariables>;
```

### Variables
The `ListBooksellerDiscounts` Query has an optional argument of type `ListBooksellerDiscountsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListBooksellerDiscountsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListBooksellerDiscounts` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListBooksellerDiscounts` Query is of type `ListBooksellerDiscountsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListBooksellerDiscountsData {
  booksellers: ({
    id: Int64String;
    booksellerCode: string;
    booksellerSubCode?: string | null;
    booksellerName: string;
    address01?: string | null;
    incumbentCode?: string | null;
    sourceRow?: number | null;
    actualDiscount?: string | null;
  } & Bookseller_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListBooksellerDiscounts`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListBooksellerDiscountsVariables } from '@dataconnect/generated';
import { useListBooksellerDiscounts } from '@dataconnect/generated/react'

export default function ListBooksellerDiscountsComponent() {
  // The `useListBooksellerDiscounts` Query hook has an optional argument of type `ListBooksellerDiscountsVariables`:
  const listBooksellerDiscountsVars: ListBooksellerDiscountsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListBooksellerDiscounts(listBooksellerDiscountsVars);
  // Variables can be defined inline as well.
  const query = useListBooksellerDiscounts({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListBooksellerDiscountsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListBooksellerDiscounts();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListBooksellerDiscounts(dataConnect, listBooksellerDiscountsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListBooksellerDiscounts(listBooksellerDiscountsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListBooksellerDiscounts(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListBooksellerDiscounts(dataConnect, listBooksellerDiscountsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.booksellers);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListBooksellers
You can execute the `ListBooksellers` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListBooksellers(dc: DataConnect, vars?: ListBooksellersVariables, options?: useDataConnectQueryOptions<ListBooksellersData>): UseDataConnectQueryResult<ListBooksellersData, ListBooksellersVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListBooksellers(vars?: ListBooksellersVariables, options?: useDataConnectQueryOptions<ListBooksellersData>): UseDataConnectQueryResult<ListBooksellersData, ListBooksellersVariables>;
```

### Variables
The `ListBooksellers` Query has an optional argument of type `ListBooksellersVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListBooksellersVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListBooksellers` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListBooksellers` Query is of type `ListBooksellersData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListBooksellersData {
  booksellers: ({
    id: Int64String;
    booksellerCode: string;
    booksellerSubCode?: string | null;
    booksellerName: string;
    academicYear?: string | null;
    address01?: string | null;
    district?: string | null;
    state?: string | null;
    pinCode?: string | null;
    gstPin?: string | null;
    incumbentCode?: string | null;
    incumbentName?: string | null;
    contactNumber?: string | null;
    email?: string | null;
    vendorType?: string | null;
    actualDiscount?: string | null;
    remark?: string | null;
  } & Bookseller_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListBooksellers`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListBooksellersVariables } from '@dataconnect/generated';
import { useListBooksellers } from '@dataconnect/generated/react'

export default function ListBooksellersComponent() {
  // The `useListBooksellers` Query hook has an optional argument of type `ListBooksellersVariables`:
  const listBooksellersVars: ListBooksellersVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListBooksellers(listBooksellersVars);
  // Variables can be defined inline as well.
  const query = useListBooksellers({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListBooksellersVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListBooksellers();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListBooksellers(dataConnect, listBooksellersVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListBooksellers(listBooksellersVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListBooksellers(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListBooksellers(dataConnect, listBooksellersVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.booksellers);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetBooksellerByCode
You can execute the `GetBooksellerByCode` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetBooksellerByCode(dc: DataConnect, vars: GetBooksellerByCodeVariables, options?: useDataConnectQueryOptions<GetBooksellerByCodeData>): UseDataConnectQueryResult<GetBooksellerByCodeData, GetBooksellerByCodeVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetBooksellerByCode(vars: GetBooksellerByCodeVariables, options?: useDataConnectQueryOptions<GetBooksellerByCodeData>): UseDataConnectQueryResult<GetBooksellerByCodeData, GetBooksellerByCodeVariables>;
```

### Variables
The `GetBooksellerByCode` Query requires an argument of type `GetBooksellerByCodeVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetBooksellerByCodeVariables {
  booksellerCode: string;
}
```
### Return Type
Recall that calling the `GetBooksellerByCode` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetBooksellerByCode` Query is of type `GetBooksellerByCodeData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface GetBooksellerByCodeData {
  booksellers: ({
    id: Int64String;
    booksellerCode: string;
    booksellerSubCode?: string | null;
    booksellerName: string;
    academicYear?: string | null;
    address01?: string | null;
    district?: string | null;
    state?: string | null;
    pinCode?: string | null;
    gstPin?: string | null;
    incumbentCode?: string | null;
    incumbentName?: string | null;
    contactNumber?: string | null;
    email?: string | null;
    vendorType?: string | null;
    remark?: string | null;
  } & Bookseller_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetBooksellerByCode`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetBooksellerByCodeVariables } from '@dataconnect/generated';
import { useGetBooksellerByCode } from '@dataconnect/generated/react'

export default function GetBooksellerByCodeComponent() {
  // The `useGetBooksellerByCode` Query hook requires an argument of type `GetBooksellerByCodeVariables`:
  const getBooksellerByCodeVars: GetBooksellerByCodeVariables = {
    booksellerCode: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetBooksellerByCode(getBooksellerByCodeVars);
  // Variables can be defined inline as well.
  const query = useGetBooksellerByCode({ booksellerCode: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetBooksellerByCode(dataConnect, getBooksellerByCodeVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetBooksellerByCode(getBooksellerByCodeVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetBooksellerByCode(dataConnect, getBooksellerByCodeVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.booksellers);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListItems
You can execute the `ListItems` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListItems(dc: DataConnect, vars?: ListItemsVariables, options?: useDataConnectQueryOptions<ListItemsData>): UseDataConnectQueryResult<ListItemsData, ListItemsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListItems(vars?: ListItemsVariables, options?: useDataConnectQueryOptions<ListItemsData>): UseDataConnectQueryResult<ListItemsData, ListItemsVariables>;
```

### Variables
The `ListItems` Query has an optional argument of type `ListItemsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListItemsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListItems` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListItems` Query is of type `ListItemsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListItemsData {
  items: ({
    id: Int64String;
    itemCode: string;
    title: string;
    categoryType?: string | null;
    categoryCode?: string | null;
    subCategoryCode?: string | null;
    languageCode?: string | null;
    customisationType?: string | null;
    customisationCode?: string | null;
    editionCode?: string | null;
    mrp?: number | null;
    isbnNo?: string | null;
    obsolete?: boolean | null;
  } & Item_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListItems`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListItemsVariables } from '@dataconnect/generated';
import { useListItems } from '@dataconnect/generated/react'

export default function ListItemsComponent() {
  // The `useListItems` Query hook has an optional argument of type `ListItemsVariables`:
  const listItemsVars: ListItemsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListItems(listItemsVars);
  // Variables can be defined inline as well.
  const query = useListItems({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListItemsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListItems();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListItems(dataConnect, listItemsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListItems(listItemsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListItems(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListItems(dataConnect, listItemsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.items);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## GetItemByCode
You can execute the `GetItemByCode` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useGetItemByCode(dc: DataConnect, vars: GetItemByCodeVariables, options?: useDataConnectQueryOptions<GetItemByCodeData>): UseDataConnectQueryResult<GetItemByCodeData, GetItemByCodeVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useGetItemByCode(vars: GetItemByCodeVariables, options?: useDataConnectQueryOptions<GetItemByCodeData>): UseDataConnectQueryResult<GetItemByCodeData, GetItemByCodeVariables>;
```

### Variables
The `GetItemByCode` Query requires an argument of type `GetItemByCodeVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface GetItemByCodeVariables {
  itemCode: string;
}
```
### Return Type
Recall that calling the `GetItemByCode` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `GetItemByCode` Query is of type `GetItemByCodeData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface GetItemByCodeData {
  items: ({
    id: Int64String;
    itemCode: string;
    title: string;
    categoryType?: string | null;
    categoryCode?: string | null;
    subCategoryCode?: string | null;
    languageCode?: string | null;
    customisationType?: string | null;
    customisationCode?: string | null;
    editionCode?: string | null;
    mrp?: number | null;
    isbnNo?: string | null;
    obsolete?: boolean | null;
  } & Item_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `GetItemByCode`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, GetItemByCodeVariables } from '@dataconnect/generated';
import { useGetItemByCode } from '@dataconnect/generated/react'

export default function GetItemByCodeComponent() {
  // The `useGetItemByCode` Query hook requires an argument of type `GetItemByCodeVariables`:
  const getItemByCodeVars: GetItemByCodeVariables = {
    itemCode: ..., 
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useGetItemByCode(getItemByCodeVars);
  // Variables can be defined inline as well.
  const query = useGetItemByCode({ itemCode: ..., });

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useGetItemByCode(dataConnect, getItemByCodeVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useGetItemByCode(getItemByCodeVars, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useGetItemByCode(dataConnect, getItemByCodeVars, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.items);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListBooksellerSchoolMapping
You can execute the `ListBooksellerSchoolMapping` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListBooksellerSchoolMapping(dc: DataConnect, vars?: ListBooksellerSchoolMappingVariables, options?: useDataConnectQueryOptions<ListBooksellerSchoolMappingData>): UseDataConnectQueryResult<ListBooksellerSchoolMappingData, ListBooksellerSchoolMappingVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListBooksellerSchoolMapping(vars?: ListBooksellerSchoolMappingVariables, options?: useDataConnectQueryOptions<ListBooksellerSchoolMappingData>): UseDataConnectQueryResult<ListBooksellerSchoolMappingData, ListBooksellerSchoolMappingVariables>;
```

### Variables
The `ListBooksellerSchoolMapping` Query has an optional argument of type `ListBooksellerSchoolMappingVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListBooksellerSchoolMappingVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListBooksellerSchoolMapping` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListBooksellerSchoolMapping` Query is of type `ListBooksellerSchoolMappingData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListBooksellerSchoolMappingData {
  booksellerSchoolMappings: ({
    id: Int64String;
    booksellerCode: string;
    booksellerSubCode?: string | null;
    ptCode: string;
  } & BooksellerSchoolMapping_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListBooksellerSchoolMapping`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListBooksellerSchoolMappingVariables } from '@dataconnect/generated';
import { useListBooksellerSchoolMapping } from '@dataconnect/generated/react'

export default function ListBooksellerSchoolMappingComponent() {
  // The `useListBooksellerSchoolMapping` Query hook has an optional argument of type `ListBooksellerSchoolMappingVariables`:
  const listBooksellerSchoolMappingVars: ListBooksellerSchoolMappingVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListBooksellerSchoolMapping(listBooksellerSchoolMappingVars);
  // Variables can be defined inline as well.
  const query = useListBooksellerSchoolMapping({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListBooksellerSchoolMappingVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListBooksellerSchoolMapping();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListBooksellerSchoolMapping(dataConnect, listBooksellerSchoolMappingVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListBooksellerSchoolMapping(listBooksellerSchoolMappingVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListBooksellerSchoolMapping(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListBooksellerSchoolMapping(dataConnect, listBooksellerSchoolMappingVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.booksellerSchoolMappings);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedSchoolGroups
You can execute the `ListSharedSchoolGroups` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedSchoolGroups(dc: DataConnect, vars?: ListSharedSchoolGroupsVariables, options?: useDataConnectQueryOptions<ListSharedSchoolGroupsData>): UseDataConnectQueryResult<ListSharedSchoolGroupsData, ListSharedSchoolGroupsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedSchoolGroups(vars?: ListSharedSchoolGroupsVariables, options?: useDataConnectQueryOptions<ListSharedSchoolGroupsData>): UseDataConnectQueryResult<ListSharedSchoolGroupsData, ListSharedSchoolGroupsVariables>;
```

### Variables
The `ListSharedSchoolGroups` Query has an optional argument of type `ListSharedSchoolGroupsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedSchoolGroupsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedSchoolGroups` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedSchoolGroups` Query is of type `ListSharedSchoolGroupsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedSchoolGroupsData {
  sharedSchoolGroups: ({
    id: Int64String;
    groupCode: string;
    groupName: string;
    active: boolean;
    syncedAt: TimestampString;
  } & SharedSchoolGroup_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedSchoolGroups`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedSchoolGroupsVariables } from '@dataconnect/generated';
import { useListSharedSchoolGroups } from '@dataconnect/generated/react'

export default function ListSharedSchoolGroupsComponent() {
  // The `useListSharedSchoolGroups` Query hook has an optional argument of type `ListSharedSchoolGroupsVariables`:
  const listSharedSchoolGroupsVars: ListSharedSchoolGroupsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedSchoolGroups(listSharedSchoolGroupsVars);
  // Variables can be defined inline as well.
  const query = useListSharedSchoolGroups({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedSchoolGroupsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedSchoolGroups();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedSchoolGroups(dataConnect, listSharedSchoolGroupsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedSchoolGroups(listSharedSchoolGroupsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedSchoolGroups(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedSchoolGroups(dataConnect, listSharedSchoolGroupsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedSchoolGroups);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedSchoolGroupLocations
You can execute the `ListSharedSchoolGroupLocations` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedSchoolGroupLocations(dc: DataConnect, vars?: ListSharedSchoolGroupLocationsVariables, options?: useDataConnectQueryOptions<ListSharedSchoolGroupLocationsData>): UseDataConnectQueryResult<ListSharedSchoolGroupLocationsData, ListSharedSchoolGroupLocationsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedSchoolGroupLocations(vars?: ListSharedSchoolGroupLocationsVariables, options?: useDataConnectQueryOptions<ListSharedSchoolGroupLocationsData>): UseDataConnectQueryResult<ListSharedSchoolGroupLocationsData, ListSharedSchoolGroupLocationsVariables>;
```

### Variables
The `ListSharedSchoolGroupLocations` Query has an optional argument of type `ListSharedSchoolGroupLocationsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedSchoolGroupLocationsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedSchoolGroupLocations` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedSchoolGroupLocations` Query is of type `ListSharedSchoolGroupLocationsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedSchoolGroupLocationsData {
  sharedSchoolGroupLocations: ({
    id: Int64String;
    groupCode: string;
    subCode: string;
    name: string;
    address?: string | null;
    district?: string | null;
    state?: string | null;
    pincode?: string | null;
    centralizedDecision?: string | null;
    syncedAt: TimestampString;
  } & SharedSchoolGroupLocation_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedSchoolGroupLocations`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedSchoolGroupLocationsVariables } from '@dataconnect/generated';
import { useListSharedSchoolGroupLocations } from '@dataconnect/generated/react'

export default function ListSharedSchoolGroupLocationsComponent() {
  // The `useListSharedSchoolGroupLocations` Query hook has an optional argument of type `ListSharedSchoolGroupLocationsVariables`:
  const listSharedSchoolGroupLocationsVars: ListSharedSchoolGroupLocationsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedSchoolGroupLocations(listSharedSchoolGroupLocationsVars);
  // Variables can be defined inline as well.
  const query = useListSharedSchoolGroupLocations({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedSchoolGroupLocationsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedSchoolGroupLocations();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedSchoolGroupLocations(dataConnect, listSharedSchoolGroupLocationsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedSchoolGroupLocations(listSharedSchoolGroupLocationsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedSchoolGroupLocations(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedSchoolGroupLocations(dataConnect, listSharedSchoolGroupLocationsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedSchoolGroupLocations);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedChristianGroups
You can execute the `ListSharedChristianGroups` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedChristianGroups(dc: DataConnect, vars?: ListSharedChristianGroupsVariables, options?: useDataConnectQueryOptions<ListSharedChristianGroupsData>): UseDataConnectQueryResult<ListSharedChristianGroupsData, ListSharedChristianGroupsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedChristianGroups(vars?: ListSharedChristianGroupsVariables, options?: useDataConnectQueryOptions<ListSharedChristianGroupsData>): UseDataConnectQueryResult<ListSharedChristianGroupsData, ListSharedChristianGroupsVariables>;
```

### Variables
The `ListSharedChristianGroups` Query has an optional argument of type `ListSharedChristianGroupsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedChristianGroupsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedChristianGroups` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedChristianGroups` Query is of type `ListSharedChristianGroupsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedChristianGroupsData {
  sharedChristianGroups: ({
    groupCode: string;
    organisationName: string;
    religionDenomination?: string | null;
    category?: string | null;
    geographyType?: string | null;
    operationalAreas?: string | null;
    locationDistrict?: string | null;
    locationState?: string | null;
    pinCode?: string | null;
    address?: string | null;
    phoneEmail?: string | null;
    runsSchools?: string | null;
    totalSchools?: string | null;
    totalStudents?: string | null;
    centralizedDecision?: string | null;
    website?: string | null;
    active: boolean;
    sourceSheetRow?: number | null;
    sourceHash?: string | null;
    syncedAt: TimestampString;
  } & SharedChristianGroup_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedChristianGroups`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedChristianGroupsVariables } from '@dataconnect/generated';
import { useListSharedChristianGroups } from '@dataconnect/generated/react'

export default function ListSharedChristianGroupsComponent() {
  // The `useListSharedChristianGroups` Query hook has an optional argument of type `ListSharedChristianGroupsVariables`:
  const listSharedChristianGroupsVars: ListSharedChristianGroupsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedChristianGroups(listSharedChristianGroupsVars);
  // Variables can be defined inline as well.
  const query = useListSharedChristianGroups({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedChristianGroupsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedChristianGroups();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedChristianGroups(dataConnect, listSharedChristianGroupsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedChristianGroups(listSharedChristianGroupsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedChristianGroups(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedChristianGroups(dataConnect, listSharedChristianGroupsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedChristianGroups);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedPreBooksellers
You can execute the `ListSharedPreBooksellers` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedPreBooksellers(dc: DataConnect, vars?: ListSharedPreBooksellersVariables, options?: useDataConnectQueryOptions<ListSharedPreBooksellersData>): UseDataConnectQueryResult<ListSharedPreBooksellersData, ListSharedPreBooksellersVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedPreBooksellers(vars?: ListSharedPreBooksellersVariables, options?: useDataConnectQueryOptions<ListSharedPreBooksellersData>): UseDataConnectQueryResult<ListSharedPreBooksellersData, ListSharedPreBooksellersVariables>;
```

### Variables
The `ListSharedPreBooksellers` Query has an optional argument of type `ListSharedPreBooksellersVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedPreBooksellersVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedPreBooksellers` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedPreBooksellers` Query is of type `ListSharedPreBooksellersData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedPreBooksellersData {
  sharedPreBooksellers: ({
    pbsCode: string;
    sourceBsCode?: string | null;
    vendorName: string;
    address?: string | null;
    district?: string | null;
    state?: string | null;
    pinCode?: string | null;
    contactPerson?: string | null;
    email?: string | null;
    taxId?: string | null;
    schoolDealCount?: string | null;
    approximateStrength?: string | null;
    groupSchoolCount?: string | null;
    committedDiscount?: string | null;
    transportCollaboration?: string | null;
    bookingStation?: string | null;
    vendorType?: string | null;
    paymentStatus?: string | null;
    conversionStatus: string;
    assignedBsCode?: string | null;
    convertedAt?: TimestampString | null;
    syncedAt: TimestampString;
  } & SharedPreBookseller_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedPreBooksellers`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedPreBooksellersVariables } from '@dataconnect/generated';
import { useListSharedPreBooksellers } from '@dataconnect/generated/react'

export default function ListSharedPreBooksellersComponent() {
  // The `useListSharedPreBooksellers` Query hook has an optional argument of type `ListSharedPreBooksellersVariables`:
  const listSharedPreBooksellersVars: ListSharedPreBooksellersVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedPreBooksellers(listSharedPreBooksellersVars);
  // Variables can be defined inline as well.
  const query = useListSharedPreBooksellers({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedPreBooksellersVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedPreBooksellers();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedPreBooksellers(dataConnect, listSharedPreBooksellersVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedPreBooksellers(listSharedPreBooksellersVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedPreBooksellers(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedPreBooksellers(dataConnect, listSharedPreBooksellersVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedPreBooksellers);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedVendors
You can execute the `ListSharedVendors` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedVendors(dc: DataConnect, vars?: ListSharedVendorsVariables, options?: useDataConnectQueryOptions<ListSharedVendorsData>): UseDataConnectQueryResult<ListSharedVendorsData, ListSharedVendorsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedVendors(vars?: ListSharedVendorsVariables, options?: useDataConnectQueryOptions<ListSharedVendorsData>): UseDataConnectQueryResult<ListSharedVendorsData, ListSharedVendorsVariables>;
```

### Variables
The `ListSharedVendors` Query has an optional argument of type `ListSharedVendorsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedVendorsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedVendors` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedVendors` Query is of type `ListSharedVendorsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedVendorsData {
  sharedVendors: ({
    vendorCode: string;
    preVendorCode?: string | null;
    booksellerCode?: string | null;
    vendorName: string;
    vendorType?: string | null;
    vendorRating?: string | null;
    actualDiscount?: string | null;
    address?: string | null;
    district?: string | null;
    state?: string | null;
    pinCode?: string | null;
    contactPerson?: string | null;
    phone?: string | null;
    email?: string | null;
    taxId?: string | null;
    paymentStatus?: string | null;
    syncedAt: TimestampString;
  } & SharedVendor_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedVendors`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedVendorsVariables } from '@dataconnect/generated';
import { useListSharedVendors } from '@dataconnect/generated/react'

export default function ListSharedVendorsComponent() {
  // The `useListSharedVendors` Query hook has an optional argument of type `ListSharedVendorsVariables`:
  const listSharedVendorsVars: ListSharedVendorsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedVendors(listSharedVendorsVars);
  // Variables can be defined inline as well.
  const query = useListSharedVendors({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedVendorsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedVendors();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedVendors(dataConnect, listSharedVendorsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedVendors(listSharedVendorsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedVendors(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedVendors(dataConnect, listSharedVendorsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedVendors);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedVendorSchools
You can execute the `ListSharedVendorSchools` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedVendorSchools(dc: DataConnect, vars?: ListSharedVendorSchoolsVariables, options?: useDataConnectQueryOptions<ListSharedVendorSchoolsData>): UseDataConnectQueryResult<ListSharedVendorSchoolsData, ListSharedVendorSchoolsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedVendorSchools(vars?: ListSharedVendorSchoolsVariables, options?: useDataConnectQueryOptions<ListSharedVendorSchoolsData>): UseDataConnectQueryResult<ListSharedVendorSchoolsData, ListSharedVendorSchoolsVariables>;
```

### Variables
The `ListSharedVendorSchools` Query has an optional argument of type `ListSharedVendorSchoolsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedVendorSchoolsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedVendorSchools` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedVendorSchools` Query is of type `ListSharedVendorSchoolsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedVendorSchoolsData {
  sharedVendorSchools: ({
    vendorCode: string;
    schoolCode: string;
    syncedAt: TimestampString;
  } & SharedVendorSchool_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedVendorSchools`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedVendorSchoolsVariables } from '@dataconnect/generated';
import { useListSharedVendorSchools } from '@dataconnect/generated/react'

export default function ListSharedVendorSchoolsComponent() {
  // The `useListSharedVendorSchools` Query hook has an optional argument of type `ListSharedVendorSchoolsVariables`:
  const listSharedVendorSchoolsVars: ListSharedVendorSchoolsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedVendorSchools(listSharedVendorSchoolsVars);
  // Variables can be defined inline as well.
  const query = useListSharedVendorSchools({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedVendorSchoolsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedVendorSchools();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedVendorSchools(dataConnect, listSharedVendorSchoolsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedVendorSchools(listSharedVendorSchoolsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedVendorSchools(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedVendorSchools(dataConnect, listSharedVendorSchoolsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedVendorSchools);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedPtCodeUsageHistory
You can execute the `ListSharedPtCodeUsageHistory` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedPtCodeUsageHistory(dc: DataConnect, vars?: ListSharedPtCodeUsageHistoryVariables, options?: useDataConnectQueryOptions<ListSharedPtCodeUsageHistoryData>): UseDataConnectQueryResult<ListSharedPtCodeUsageHistoryData, ListSharedPtCodeUsageHistoryVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedPtCodeUsageHistory(vars?: ListSharedPtCodeUsageHistoryVariables, options?: useDataConnectQueryOptions<ListSharedPtCodeUsageHistoryData>): UseDataConnectQueryResult<ListSharedPtCodeUsageHistoryData, ListSharedPtCodeUsageHistoryVariables>;
```

### Variables
The `ListSharedPtCodeUsageHistory` Query has an optional argument of type `ListSharedPtCodeUsageHistoryVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedPtCodeUsageHistoryVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedPtCodeUsageHistory` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedPtCodeUsageHistory` Query is of type `ListSharedPtCodeUsageHistoryData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedPtCodeUsageHistoryData {
  sharedPtCodeUsageHistories: ({
    ptCode: string;
    sessionYear: string;
    syncedAt: TimestampString;
  } & SharedPtCodeUsageHistory_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedPtCodeUsageHistory`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedPtCodeUsageHistoryVariables } from '@dataconnect/generated';
import { useListSharedPtCodeUsageHistory } from '@dataconnect/generated/react'

export default function ListSharedPtCodeUsageHistoryComponent() {
  // The `useListSharedPtCodeUsageHistory` Query hook has an optional argument of type `ListSharedPtCodeUsageHistoryVariables`:
  const listSharedPtCodeUsageHistoryVars: ListSharedPtCodeUsageHistoryVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedPtCodeUsageHistory(listSharedPtCodeUsageHistoryVars);
  // Variables can be defined inline as well.
  const query = useListSharedPtCodeUsageHistory({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedPtCodeUsageHistoryVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedPtCodeUsageHistory();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedPtCodeUsageHistory(dataConnect, listSharedPtCodeUsageHistoryVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedPtCodeUsageHistory(listSharedPtCodeUsageHistoryVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedPtCodeUsageHistory(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedPtCodeUsageHistory(dataConnect, listSharedPtCodeUsageHistoryVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedPtCodeUsageHistories);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedExecutives
You can execute the `ListSharedExecutives` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedExecutives(dc: DataConnect, vars?: ListSharedExecutivesVariables, options?: useDataConnectQueryOptions<ListSharedExecutivesData>): UseDataConnectQueryResult<ListSharedExecutivesData, ListSharedExecutivesVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedExecutives(vars?: ListSharedExecutivesVariables, options?: useDataConnectQueryOptions<ListSharedExecutivesData>): UseDataConnectQueryResult<ListSharedExecutivesData, ListSharedExecutivesVariables>;
```

### Variables
The `ListSharedExecutives` Query has an optional argument of type `ListSharedExecutivesVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedExecutivesVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedExecutives` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedExecutives` Query is of type `ListSharedExecutivesData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedExecutivesData {
  sharedExecutives: ({
    incumbentCode: string;
    name: string;
    mobile?: string | null;
    email?: string | null;
    baseLocation?: string | null;
    syncedAt: TimestampString;
  } & SharedExecutive_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedExecutives`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedExecutivesVariables } from '@dataconnect/generated';
import { useListSharedExecutives } from '@dataconnect/generated/react'

export default function ListSharedExecutivesComponent() {
  // The `useListSharedExecutives` Query hook has an optional argument of type `ListSharedExecutivesVariables`:
  const listSharedExecutivesVars: ListSharedExecutivesVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedExecutives(listSharedExecutivesVars);
  // Variables can be defined inline as well.
  const query = useListSharedExecutives({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedExecutivesVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedExecutives();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedExecutives(dataConnect, listSharedExecutivesVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedExecutives(listSharedExecutivesVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedExecutives(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedExecutives(dataConnect, listSharedExecutivesVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedExecutives);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedSchoolExecutiveDefaults
You can execute the `ListSharedSchoolExecutiveDefaults` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedSchoolExecutiveDefaults(dc: DataConnect, vars?: ListSharedSchoolExecutiveDefaultsVariables, options?: useDataConnectQueryOptions<ListSharedSchoolExecutiveDefaultsData>): UseDataConnectQueryResult<ListSharedSchoolExecutiveDefaultsData, ListSharedSchoolExecutiveDefaultsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedSchoolExecutiveDefaults(vars?: ListSharedSchoolExecutiveDefaultsVariables, options?: useDataConnectQueryOptions<ListSharedSchoolExecutiveDefaultsData>): UseDataConnectQueryResult<ListSharedSchoolExecutiveDefaultsData, ListSharedSchoolExecutiveDefaultsVariables>;
```

### Variables
The `ListSharedSchoolExecutiveDefaults` Query has an optional argument of type `ListSharedSchoolExecutiveDefaultsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedSchoolExecutiveDefaultsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedSchoolExecutiveDefaults` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedSchoolExecutiveDefaults` Query is of type `ListSharedSchoolExecutiveDefaultsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedSchoolExecutiveDefaultsData {
  sharedSchoolExecutiveDefaults: ({
    prCode: string;
    incumbentCode?: string | null;
    name: string;
    updatedAt: TimestampString;
  } & SharedSchoolExecutiveDefault_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedSchoolExecutiveDefaults`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedSchoolExecutiveDefaultsVariables } from '@dataconnect/generated';
import { useListSharedSchoolExecutiveDefaults } from '@dataconnect/generated/react'

export default function ListSharedSchoolExecutiveDefaultsComponent() {
  // The `useListSharedSchoolExecutiveDefaults` Query hook has an optional argument of type `ListSharedSchoolExecutiveDefaultsVariables`:
  const listSharedSchoolExecutiveDefaultsVars: ListSharedSchoolExecutiveDefaultsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedSchoolExecutiveDefaults(listSharedSchoolExecutiveDefaultsVars);
  // Variables can be defined inline as well.
  const query = useListSharedSchoolExecutiveDefaults({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedSchoolExecutiveDefaultsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedSchoolExecutiveDefaults();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedSchoolExecutiveDefaults(dataConnect, listSharedSchoolExecutiveDefaultsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedSchoolExecutiveDefaults(listSharedSchoolExecutiveDefaultsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedSchoolExecutiveDefaults(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedSchoolExecutiveDefaults(dataConnect, listSharedSchoolExecutiveDefaultsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedSchoolExecutiveDefaults);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedSchoolWiseDiscounts
You can execute the `ListSharedSchoolWiseDiscounts` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedSchoolWiseDiscounts(dc: DataConnect, vars?: ListSharedSchoolWiseDiscountsVariables, options?: useDataConnectQueryOptions<ListSharedSchoolWiseDiscountsData>): UseDataConnectQueryResult<ListSharedSchoolWiseDiscountsData, ListSharedSchoolWiseDiscountsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedSchoolWiseDiscounts(vars?: ListSharedSchoolWiseDiscountsVariables, options?: useDataConnectQueryOptions<ListSharedSchoolWiseDiscountsData>): UseDataConnectQueryResult<ListSharedSchoolWiseDiscountsData, ListSharedSchoolWiseDiscountsVariables>;
```

### Variables
The `ListSharedSchoolWiseDiscounts` Query has an optional argument of type `ListSharedSchoolWiseDiscountsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedSchoolWiseDiscountsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedSchoolWiseDiscounts` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedSchoolWiseDiscounts` Query is of type `ListSharedSchoolWiseDiscountsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedSchoolWiseDiscountsData {
  sharedSchoolWiseDiscounts: ({
    sourceSpreadsheetId: string;
    sourceSheetId: number;
    sourceRow: number;
    prCode?: string | null;
    ptCode?: string | null;
    schoolName?: string | null;
    district?: string | null;
    state?: string | null;
    billingToWhom?: string | null;
    bookseller?: string | null;
    discount?: string | null;
    groupCode?: string | null;
    groupName?: string | null;
    importedAt: TimestampString;
  } & SharedSchoolWiseDiscount_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedSchoolWiseDiscounts`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedSchoolWiseDiscountsVariables } from '@dataconnect/generated';
import { useListSharedSchoolWiseDiscounts } from '@dataconnect/generated/react'

export default function ListSharedSchoolWiseDiscountsComponent() {
  // The `useListSharedSchoolWiseDiscounts` Query hook has an optional argument of type `ListSharedSchoolWiseDiscountsVariables`:
  const listSharedSchoolWiseDiscountsVars: ListSharedSchoolWiseDiscountsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedSchoolWiseDiscounts(listSharedSchoolWiseDiscountsVars);
  // Variables can be defined inline as well.
  const query = useListSharedSchoolWiseDiscounts({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedSchoolWiseDiscountsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedSchoolWiseDiscounts();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedSchoolWiseDiscounts(dataConnect, listSharedSchoolWiseDiscountsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedSchoolWiseDiscounts(listSharedSchoolWiseDiscountsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedSchoolWiseDiscounts(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedSchoolWiseDiscounts(dataConnect, listSharedSchoolWiseDiscountsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedSchoolWiseDiscounts);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedBooksellerExecutiveKeys
You can execute the `ListSharedBooksellerExecutiveKeys` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedBooksellerExecutiveKeys(dc: DataConnect, vars?: ListSharedBooksellerExecutiveKeysVariables, options?: useDataConnectQueryOptions<ListSharedBooksellerExecutiveKeysData>): UseDataConnectQueryResult<ListSharedBooksellerExecutiveKeysData, ListSharedBooksellerExecutiveKeysVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedBooksellerExecutiveKeys(vars?: ListSharedBooksellerExecutiveKeysVariables, options?: useDataConnectQueryOptions<ListSharedBooksellerExecutiveKeysData>): UseDataConnectQueryResult<ListSharedBooksellerExecutiveKeysData, ListSharedBooksellerExecutiveKeysVariables>;
```

### Variables
The `ListSharedBooksellerExecutiveKeys` Query has an optional argument of type `ListSharedBooksellerExecutiveKeysVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedBooksellerExecutiveKeysVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedBooksellerExecutiveKeys` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedBooksellerExecutiveKeys` Query is of type `ListSharedBooksellerExecutiveKeysData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedBooksellerExecutiveKeysData {
  sharedBooksellerExecutives: ({
    sourceSpreadsheetId: string;
    sourceSheetId: number;
    sourceSheetRow: number;
  } & SharedBooksellerExecutive_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedBooksellerExecutiveKeys`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedBooksellerExecutiveKeysVariables } from '@dataconnect/generated';
import { useListSharedBooksellerExecutiveKeys } from '@dataconnect/generated/react'

export default function ListSharedBooksellerExecutiveKeysComponent() {
  // The `useListSharedBooksellerExecutiveKeys` Query hook has an optional argument of type `ListSharedBooksellerExecutiveKeysVariables`:
  const listSharedBooksellerExecutiveKeysVars: ListSharedBooksellerExecutiveKeysVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedBooksellerExecutiveKeys(listSharedBooksellerExecutiveKeysVars);
  // Variables can be defined inline as well.
  const query = useListSharedBooksellerExecutiveKeys({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedBooksellerExecutiveKeysVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedBooksellerExecutiveKeys();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedBooksellerExecutiveKeys(dataConnect, listSharedBooksellerExecutiveKeysVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedBooksellerExecutiveKeys(listSharedBooksellerExecutiveKeysVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedBooksellerExecutiveKeys(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedBooksellerExecutiveKeys(dataConnect, listSharedBooksellerExecutiveKeysVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedBooksellerExecutives);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedChristianIncumbents
You can execute the `ListSharedChristianIncumbents` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedChristianIncumbents(dc: DataConnect, vars?: ListSharedChristianIncumbentsVariables, options?: useDataConnectQueryOptions<ListSharedChristianIncumbentsData>): UseDataConnectQueryResult<ListSharedChristianIncumbentsData, ListSharedChristianIncumbentsVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedChristianIncumbents(vars?: ListSharedChristianIncumbentsVariables, options?: useDataConnectQueryOptions<ListSharedChristianIncumbentsData>): UseDataConnectQueryResult<ListSharedChristianIncumbentsData, ListSharedChristianIncumbentsVariables>;
```

### Variables
The `ListSharedChristianIncumbents` Query has an optional argument of type `ListSharedChristianIncumbentsVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedChristianIncumbentsVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedChristianIncumbents` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedChristianIncumbents` Query is of type `ListSharedChristianIncumbentsData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedChristianIncumbentsData {
  sharedChristianIncumbents: ({
    organisationCode: string;
    incumbentCode: string;
    name: string;
    religiousHierarchy1?: string | null;
    religiousHierarchy2?: string | null;
    contact1?: string | null;
    contact2?: string | null;
    email?: string | null;
    sourceSpreadsheetId: string;
    sourceSheetId: number;
    sourceSheetRow: number;
    sourceValues: unknown;
    importedAt: TimestampString;
  } & SharedChristianIncumbent_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedChristianIncumbents`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedChristianIncumbentsVariables } from '@dataconnect/generated';
import { useListSharedChristianIncumbents } from '@dataconnect/generated/react'

export default function ListSharedChristianIncumbentsComponent() {
  // The `useListSharedChristianIncumbents` Query hook has an optional argument of type `ListSharedChristianIncumbentsVariables`:
  const listSharedChristianIncumbentsVars: ListSharedChristianIncumbentsVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedChristianIncumbents(listSharedChristianIncumbentsVars);
  // Variables can be defined inline as well.
  const query = useListSharedChristianIncumbents({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedChristianIncumbentsVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedChristianIncumbents();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedChristianIncumbents(dataConnect, listSharedChristianIncumbentsVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedChristianIncumbents(listSharedChristianIncumbentsVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedChristianIncumbents(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedChristianIncumbents(dataConnect, listSharedChristianIncumbentsVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedChristianIncumbents);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## ListSharedOrderSchoolExecutives
You can execute the `ListSharedOrderSchoolExecutives` Query using the following Query hook function, which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts):

```javascript
useListSharedOrderSchoolExecutives(dc: DataConnect, vars?: ListSharedOrderSchoolExecutivesVariables, options?: useDataConnectQueryOptions<ListSharedOrderSchoolExecutivesData>): UseDataConnectQueryResult<ListSharedOrderSchoolExecutivesData, ListSharedOrderSchoolExecutivesVariables>;
```
You can also pass in a `DataConnect` instance to the Query hook function.
```javascript
useListSharedOrderSchoolExecutives(vars?: ListSharedOrderSchoolExecutivesVariables, options?: useDataConnectQueryOptions<ListSharedOrderSchoolExecutivesData>): UseDataConnectQueryResult<ListSharedOrderSchoolExecutivesData, ListSharedOrderSchoolExecutivesVariables>;
```

### Variables
The `ListSharedOrderSchoolExecutives` Query has an optional argument of type `ListSharedOrderSchoolExecutivesVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface ListSharedOrderSchoolExecutivesVariables {
  limit?: number | null;
  offset?: number | null;
}
```
### Return Type
Recall that calling the `ListSharedOrderSchoolExecutives` Query hook function returns a `UseQueryResult` object. This object holds the state of your Query, including whether the Query is loading, has completed, or has succeeded/failed, and any data returned by the Query, among other things.

To check the status of a Query, use the `UseQueryResult.status` field. You can also check for pending / success / error status using the `UseQueryResult.isPending`, `UseQueryResult.isSuccess`, and `UseQueryResult.isError` fields.

To access the data returned by a Query, use the `UseQueryResult.data` field. The data for the `ListSharedOrderSchoolExecutives` Query is of type `ListSharedOrderSchoolExecutivesData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface ListSharedOrderSchoolExecutivesData {
  sharedOrderSchoolExecutives: ({
    orderSheet1Id: number;
    schoolCode: string;
    incumbentCode?: string | null;
    name: string;
    executiveSource?: string | null;
    booksellerExecutiveId?: number | null;
    christianIncumbentId?: number | null;
  } & SharedOrderSchoolExecutive_Key)[];
}
```

To learn more about the `UseQueryResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useQuery).

### Using `ListSharedOrderSchoolExecutives`'s Query hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, ListSharedOrderSchoolExecutivesVariables } from '@dataconnect/generated';
import { useListSharedOrderSchoolExecutives } from '@dataconnect/generated/react'

export default function ListSharedOrderSchoolExecutivesComponent() {
  // The `useListSharedOrderSchoolExecutives` Query hook has an optional argument of type `ListSharedOrderSchoolExecutivesVariables`:
  const listSharedOrderSchoolExecutivesVars: ListSharedOrderSchoolExecutivesVariables = {
    limit: ..., // optional
    offset: ..., // optional
  };

  // You don't have to do anything to "execute" the Query.
  // Call the Query hook function to get a `UseQueryResult` object which holds the state of your Query.
  const query = useListSharedOrderSchoolExecutives(listSharedOrderSchoolExecutivesVars);
  // Variables can be defined inline as well.
  const query = useListSharedOrderSchoolExecutives({ limit: ..., offset: ..., });
  // Since all variables are optional for this Query, you can omit the `ListSharedOrderSchoolExecutivesVariables` argument.
  // (as long as you don't want to provide any `options`!)
  const query = useListSharedOrderSchoolExecutives();

  // You can also pass in a `DataConnect` instance to the Query hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const query = useListSharedOrderSchoolExecutives(dataConnect, listSharedOrderSchoolExecutivesVars);

  // You can also pass in a `useDataConnectQueryOptions` object to the Query hook function.
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedOrderSchoolExecutives(listSharedOrderSchoolExecutivesVars, options);
  // If you'd like to provide options without providing any variables, you must
  // pass `undefined` where you would normally pass the variables.
  const query = useListSharedOrderSchoolExecutives(undefined, options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectQueryOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = { staleTime: 5 * 1000 };
  const query = useListSharedOrderSchoolExecutives(dataConnect, listSharedOrderSchoolExecutivesVars /** or undefined */, options);

  // Then, you can render your component dynamically based on the status of the Query.
  if (query.isPending) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return <div>Error: {query.error.message}</div>;
  }

  // If the Query is successful, you can access the data returned using the `UseQueryResult.data` field.
  if (query.isSuccess) {
    console.log(query.data.sharedOrderSchoolExecutives);
  }
  return <div>Query execution {query.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

# Mutations

The React generated SDK provides Mutations hook functions that call and return [`useDataConnectMutation`](https://react-query-firebase.invertase.dev/react/data-connect/mutations) hooks from TanStack Query Firebase.

Calling these hook functions will return a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, and the most recent data returned by the Mutation, among other things. To learn more about these hooks and how to use them, see the [TanStack Query Firebase documentation](https://react-query-firebase.invertase.dev/react/data-connect/mutations).

Mutation hooks do not execute their Mutations automatically when called. Rather, after calling the Mutation hook function and getting a `UseMutationResult` object, you must call the `UseMutationResult.mutate()` function to execute the Mutation.

To learn more about TanStack React Query's Mutations, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/guides/mutations).

## Using Mutation Hooks
Here's a general overview of how to use the generated Mutation hooks in your code:

- Mutation hook functions are not called with the arguments to the Mutation. Instead, arguments are passed to `UseMutationResult.mutate()`.
- If the Mutation has no variables, the `mutate()` function does not require arguments.
- If the Mutation has any required variables, the `mutate()` function will require at least one argument: an object that contains all the required variables for the Mutation.
- If the Mutation has some required and some optional variables, only required variables are necessary in the variables argument object, and optional variables may be provided as well.
- If all of the Mutation's variables are optional, the Mutation hook function does not require any arguments.
- Mutation hook functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.
- Mutation hooks also accept an `options` argument of type `useDataConnectMutationOptions`. To learn more about the `options` argument, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/guides/mutations#mutation-side-effects).
  - `UseMutationResult.mutate()` also accepts an `options` argument of type `useDataConnectMutationOptions`.
  - ***Special case:*** If the Mutation has no arguments (or all optional arguments and you wish to provide none), and you want to pass `options` to `UseMutationResult.mutate()`, you must pass `undefined` where you would normally pass the Mutation's arguments, and then may provide the options argument.

Below are examples of how to use the `example` connector's generated Mutation hook functions to execute each Mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#operations-react-angular).

## SetBooksellerActualDiscount
You can execute the `SetBooksellerActualDiscount` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useSetBooksellerActualDiscount(options?: useDataConnectMutationOptions<SetBooksellerActualDiscountData, FirebaseError, SetBooksellerActualDiscountVariables>): UseDataConnectMutationResult<SetBooksellerActualDiscountData, SetBooksellerActualDiscountVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useSetBooksellerActualDiscount(dc: DataConnect, options?: useDataConnectMutationOptions<SetBooksellerActualDiscountData, FirebaseError, SetBooksellerActualDiscountVariables>): UseDataConnectMutationResult<SetBooksellerActualDiscountData, SetBooksellerActualDiscountVariables>;
```

### Variables
The `SetBooksellerActualDiscount` Mutation requires an argument of type `SetBooksellerActualDiscountVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface SetBooksellerActualDiscountVariables {
  id: Int64String;
  actualDiscount?: string | null;
}
```
### Return Type
Recall that calling the `SetBooksellerActualDiscount` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `SetBooksellerActualDiscount` Mutation is of type `SetBooksellerActualDiscountData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface SetBooksellerActualDiscountData {
  bookseller_updateMany: number;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `SetBooksellerActualDiscount`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, SetBooksellerActualDiscountVariables } from '@dataconnect/generated';
import { useSetBooksellerActualDiscount } from '@dataconnect/generated/react'

export default function SetBooksellerActualDiscountComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useSetBooksellerActualDiscount();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useSetBooksellerActualDiscount(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useSetBooksellerActualDiscount(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useSetBooksellerActualDiscount(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useSetBooksellerActualDiscount` Mutation requires an argument of type `SetBooksellerActualDiscountVariables`:
  const setBooksellerActualDiscountVars: SetBooksellerActualDiscountVariables = {
    id: ..., 
    actualDiscount: ..., // optional
  };
  mutation.mutate(setBooksellerActualDiscountVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., actualDiscount: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(setBooksellerActualDiscountVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.bookseller_updateMany);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertChristianGroup
You can execute the `UpsertChristianGroup` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertChristianGroup(options?: useDataConnectMutationOptions<UpsertChristianGroupData, FirebaseError, UpsertChristianGroupVariables>): UseDataConnectMutationResult<UpsertChristianGroupData, UpsertChristianGroupVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertChristianGroup(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertChristianGroupData, FirebaseError, UpsertChristianGroupVariables>): UseDataConnectMutationResult<UpsertChristianGroupData, UpsertChristianGroupVariables>;
```

### Variables
The `UpsertChristianGroup` Mutation requires an argument of type `UpsertChristianGroupVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertChristianGroupVariables {
  groupCode: string;
  organisationName: string;
  religionDenomination?: string | null;
  category?: string | null;
  geographyType?: string | null;
  operationalAreas?: string | null;
  locationDistrict?: string | null;
  locationState?: string | null;
  pinCode?: string | null;
  address?: string | null;
  phoneEmail?: string | null;
  runsSchools?: string | null;
  totalSchools?: string | null;
  totalStudents?: string | null;
  centralizedDecision?: string | null;
  website?: string | null;
  active: boolean;
  sourceSheetRow?: number | null;
  sourceHash?: string | null;
}
```
### Return Type
Recall that calling the `UpsertChristianGroup` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertChristianGroup` Mutation is of type `UpsertChristianGroupData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertChristianGroupData {
  sharedChristianGroup_upsert: SharedChristianGroup_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertChristianGroup`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertChristianGroupVariables } from '@dataconnect/generated';
import { useUpsertChristianGroup } from '@dataconnect/generated/react'

export default function UpsertChristianGroupComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertChristianGroup();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertChristianGroup(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertChristianGroup(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertChristianGroup(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertChristianGroup` Mutation requires an argument of type `UpsertChristianGroupVariables`:
  const upsertChristianGroupVars: UpsertChristianGroupVariables = {
    groupCode: ..., 
    organisationName: ..., 
    religionDenomination: ..., // optional
    category: ..., // optional
    geographyType: ..., // optional
    operationalAreas: ..., // optional
    locationDistrict: ..., // optional
    locationState: ..., // optional
    pinCode: ..., // optional
    address: ..., // optional
    phoneEmail: ..., // optional
    runsSchools: ..., // optional
    totalSchools: ..., // optional
    totalStudents: ..., // optional
    centralizedDecision: ..., // optional
    website: ..., // optional
    active: ..., 
    sourceSheetRow: ..., // optional
    sourceHash: ..., // optional
  };
  mutation.mutate(upsertChristianGroupVars);
  // Variables can be defined inline as well.
  mutation.mutate({ groupCode: ..., organisationName: ..., religionDenomination: ..., category: ..., geographyType: ..., operationalAreas: ..., locationDistrict: ..., locationState: ..., pinCode: ..., address: ..., phoneEmail: ..., runsSchools: ..., totalSchools: ..., totalStudents: ..., centralizedDecision: ..., website: ..., active: ..., sourceSheetRow: ..., sourceHash: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertChristianGroupVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedChristianGroup_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## SetChristianGroupActive
You can execute the `SetChristianGroupActive` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useSetChristianGroupActive(options?: useDataConnectMutationOptions<SetChristianGroupActiveData, FirebaseError, SetChristianGroupActiveVariables>): UseDataConnectMutationResult<SetChristianGroupActiveData, SetChristianGroupActiveVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useSetChristianGroupActive(dc: DataConnect, options?: useDataConnectMutationOptions<SetChristianGroupActiveData, FirebaseError, SetChristianGroupActiveVariables>): UseDataConnectMutationResult<SetChristianGroupActiveData, SetChristianGroupActiveVariables>;
```

### Variables
The `SetChristianGroupActive` Mutation requires an argument of type `SetChristianGroupActiveVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface SetChristianGroupActiveVariables {
  groupCode: string;
  active: boolean;
}
```
### Return Type
Recall that calling the `SetChristianGroupActive` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `SetChristianGroupActive` Mutation is of type `SetChristianGroupActiveData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface SetChristianGroupActiveData {
  sharedChristianGroup_update?: SharedChristianGroup_Key | null;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `SetChristianGroupActive`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, SetChristianGroupActiveVariables } from '@dataconnect/generated';
import { useSetChristianGroupActive } from '@dataconnect/generated/react'

export default function SetChristianGroupActiveComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useSetChristianGroupActive();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useSetChristianGroupActive(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useSetChristianGroupActive(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useSetChristianGroupActive(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useSetChristianGroupActive` Mutation requires an argument of type `SetChristianGroupActiveVariables`:
  const setChristianGroupActiveVars: SetChristianGroupActiveVariables = {
    groupCode: ..., 
    active: ..., 
  };
  mutation.mutate(setChristianGroupActiveVars);
  // Variables can be defined inline as well.
  mutation.mutate({ groupCode: ..., active: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(setChristianGroupActiveVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedChristianGroup_update);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertPreBookseller
You can execute the `UpsertPreBookseller` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertPreBookseller(options?: useDataConnectMutationOptions<UpsertPreBooksellerData, FirebaseError, UpsertPreBooksellerVariables>): UseDataConnectMutationResult<UpsertPreBooksellerData, UpsertPreBooksellerVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertPreBookseller(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertPreBooksellerData, FirebaseError, UpsertPreBooksellerVariables>): UseDataConnectMutationResult<UpsertPreBooksellerData, UpsertPreBooksellerVariables>;
```

### Variables
The `UpsertPreBookseller` Mutation requires an argument of type `UpsertPreBooksellerVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertPreBooksellerVariables {
  pbsCode: string;
  sourceBsCode?: string | null;
  vendorName: string;
  address?: string | null;
  district?: string | null;
  state?: string | null;
  pinCode?: string | null;
  contactPerson?: string | null;
  email?: string | null;
  taxId?: string | null;
  schoolDealCount?: string | null;
  approximateStrength?: string | null;
  groupSchoolCount?: string | null;
  committedDiscount?: string | null;
  transportCollaboration?: string | null;
  bookingStation?: string | null;
  vendorType?: string | null;
  paymentStatus?: string | null;
  conversionStatus: string;
  assignedBsCode?: string | null;
  convertedAt?: TimestampString | null;
}
```
### Return Type
Recall that calling the `UpsertPreBookseller` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertPreBookseller` Mutation is of type `UpsertPreBooksellerData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertPreBooksellerData {
  sharedPreBookseller_upsert: SharedPreBookseller_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertPreBookseller`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertPreBooksellerVariables } from '@dataconnect/generated';
import { useUpsertPreBookseller } from '@dataconnect/generated/react'

export default function UpsertPreBooksellerComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertPreBookseller();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertPreBookseller(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertPreBookseller(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertPreBookseller(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertPreBookseller` Mutation requires an argument of type `UpsertPreBooksellerVariables`:
  const upsertPreBooksellerVars: UpsertPreBooksellerVariables = {
    pbsCode: ..., 
    sourceBsCode: ..., // optional
    vendorName: ..., 
    address: ..., // optional
    district: ..., // optional
    state: ..., // optional
    pinCode: ..., // optional
    contactPerson: ..., // optional
    email: ..., // optional
    taxId: ..., // optional
    schoolDealCount: ..., // optional
    approximateStrength: ..., // optional
    groupSchoolCount: ..., // optional
    committedDiscount: ..., // optional
    transportCollaboration: ..., // optional
    bookingStation: ..., // optional
    vendorType: ..., // optional
    paymentStatus: ..., // optional
    conversionStatus: ..., 
    assignedBsCode: ..., // optional
    convertedAt: ..., // optional
  };
  mutation.mutate(upsertPreBooksellerVars);
  // Variables can be defined inline as well.
  mutation.mutate({ pbsCode: ..., sourceBsCode: ..., vendorName: ..., address: ..., district: ..., state: ..., pinCode: ..., contactPerson: ..., email: ..., taxId: ..., schoolDealCount: ..., approximateStrength: ..., groupSchoolCount: ..., committedDiscount: ..., transportCollaboration: ..., bookingStation: ..., vendorType: ..., paymentStatus: ..., conversionStatus: ..., assignedBsCode: ..., convertedAt: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertPreBooksellerVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedPreBookseller_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedSchoolGroup
You can execute the `UpsertSharedSchoolGroup` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedSchoolGroup(options?: useDataConnectMutationOptions<UpsertSharedSchoolGroupData, FirebaseError, UpsertSharedSchoolGroupVariables>): UseDataConnectMutationResult<UpsertSharedSchoolGroupData, UpsertSharedSchoolGroupVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedSchoolGroup(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedSchoolGroupData, FirebaseError, UpsertSharedSchoolGroupVariables>): UseDataConnectMutationResult<UpsertSharedSchoolGroupData, UpsertSharedSchoolGroupVariables>;
```

### Variables
The `UpsertSharedSchoolGroup` Mutation requires an argument of type `UpsertSharedSchoolGroupVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedSchoolGroupVariables {
  id: Int64String;
  groupCode: string;
  groupName: string;
  active: boolean;
}
```
### Return Type
Recall that calling the `UpsertSharedSchoolGroup` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedSchoolGroup` Mutation is of type `UpsertSharedSchoolGroupData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedSchoolGroupData {
  sharedSchoolGroup_upsert: SharedSchoolGroup_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedSchoolGroup`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedSchoolGroupVariables } from '@dataconnect/generated';
import { useUpsertSharedSchoolGroup } from '@dataconnect/generated/react'

export default function UpsertSharedSchoolGroupComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedSchoolGroup();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedSchoolGroup(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedSchoolGroup(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedSchoolGroup(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedSchoolGroup` Mutation requires an argument of type `UpsertSharedSchoolGroupVariables`:
  const upsertSharedSchoolGroupVars: UpsertSharedSchoolGroupVariables = {
    id: ..., 
    groupCode: ..., 
    groupName: ..., 
    active: ..., 
  };
  mutation.mutate(upsertSharedSchoolGroupVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., groupCode: ..., groupName: ..., active: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedSchoolGroupVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedSchoolGroup_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedSchoolGroupLocation
You can execute the `UpsertSharedSchoolGroupLocation` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedSchoolGroupLocation(options?: useDataConnectMutationOptions<UpsertSharedSchoolGroupLocationData, FirebaseError, UpsertSharedSchoolGroupLocationVariables>): UseDataConnectMutationResult<UpsertSharedSchoolGroupLocationData, UpsertSharedSchoolGroupLocationVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedSchoolGroupLocation(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedSchoolGroupLocationData, FirebaseError, UpsertSharedSchoolGroupLocationVariables>): UseDataConnectMutationResult<UpsertSharedSchoolGroupLocationData, UpsertSharedSchoolGroupLocationVariables>;
```

### Variables
The `UpsertSharedSchoolGroupLocation` Mutation requires an argument of type `UpsertSharedSchoolGroupLocationVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedSchoolGroupLocationVariables {
  id: Int64String;
  groupCode: string;
  subCode: string;
  name: string;
  address?: string | null;
  district?: string | null;
  state?: string | null;
  pincode?: string | null;
  centralizedDecision?: string | null;
}
```
### Return Type
Recall that calling the `UpsertSharedSchoolGroupLocation` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedSchoolGroupLocation` Mutation is of type `UpsertSharedSchoolGroupLocationData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedSchoolGroupLocationData {
  sharedSchoolGroupLocation_upsert: SharedSchoolGroupLocation_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedSchoolGroupLocation`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedSchoolGroupLocationVariables } from '@dataconnect/generated';
import { useUpsertSharedSchoolGroupLocation } from '@dataconnect/generated/react'

export default function UpsertSharedSchoolGroupLocationComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedSchoolGroupLocation();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedSchoolGroupLocation(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedSchoolGroupLocation(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedSchoolGroupLocation(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedSchoolGroupLocation` Mutation requires an argument of type `UpsertSharedSchoolGroupLocationVariables`:
  const upsertSharedSchoolGroupLocationVars: UpsertSharedSchoolGroupLocationVariables = {
    id: ..., 
    groupCode: ..., 
    subCode: ..., 
    name: ..., 
    address: ..., // optional
    district: ..., // optional
    state: ..., // optional
    pincode: ..., // optional
    centralizedDecision: ..., // optional
  };
  mutation.mutate(upsertSharedSchoolGroupLocationVars);
  // Variables can be defined inline as well.
  mutation.mutate({ id: ..., groupCode: ..., subCode: ..., name: ..., address: ..., district: ..., state: ..., pincode: ..., centralizedDecision: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedSchoolGroupLocationVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedSchoolGroupLocation_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedVendor
You can execute the `UpsertSharedVendor` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedVendor(options?: useDataConnectMutationOptions<UpsertSharedVendorData, FirebaseError, UpsertSharedVendorVariables>): UseDataConnectMutationResult<UpsertSharedVendorData, UpsertSharedVendorVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedVendor(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedVendorData, FirebaseError, UpsertSharedVendorVariables>): UseDataConnectMutationResult<UpsertSharedVendorData, UpsertSharedVendorVariables>;
```

### Variables
The `UpsertSharedVendor` Mutation requires an argument of type `UpsertSharedVendorVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedVendorVariables {
  vendorCode: string;
  preVendorCode?: string | null;
  booksellerCode?: string | null;
  vendorName: string;
  vendorType?: string | null;
  vendorRating?: string | null;
  actualDiscount?: string | null;
  address?: string | null;
  district?: string | null;
  state?: string | null;
  pinCode?: string | null;
  contactPerson?: string | null;
  phone?: string | null;
  email?: string | null;
  taxId?: string | null;
  paymentStatus?: string | null;
}
```
### Return Type
Recall that calling the `UpsertSharedVendor` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedVendor` Mutation is of type `UpsertSharedVendorData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedVendorData {
  sharedVendor_upsert: SharedVendor_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedVendor`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedVendorVariables } from '@dataconnect/generated';
import { useUpsertSharedVendor } from '@dataconnect/generated/react'

export default function UpsertSharedVendorComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedVendor();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedVendor(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedVendor(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedVendor(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedVendor` Mutation requires an argument of type `UpsertSharedVendorVariables`:
  const upsertSharedVendorVars: UpsertSharedVendorVariables = {
    vendorCode: ..., 
    preVendorCode: ..., // optional
    booksellerCode: ..., // optional
    vendorName: ..., 
    vendorType: ..., // optional
    vendorRating: ..., // optional
    actualDiscount: ..., // optional
    address: ..., // optional
    district: ..., // optional
    state: ..., // optional
    pinCode: ..., // optional
    contactPerson: ..., // optional
    phone: ..., // optional
    email: ..., // optional
    taxId: ..., // optional
    paymentStatus: ..., // optional
  };
  mutation.mutate(upsertSharedVendorVars);
  // Variables can be defined inline as well.
  mutation.mutate({ vendorCode: ..., preVendorCode: ..., booksellerCode: ..., vendorName: ..., vendorType: ..., vendorRating: ..., actualDiscount: ..., address: ..., district: ..., state: ..., pinCode: ..., contactPerson: ..., phone: ..., email: ..., taxId: ..., paymentStatus: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedVendorVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedVendor_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedVendorSchool
You can execute the `UpsertSharedVendorSchool` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedVendorSchool(options?: useDataConnectMutationOptions<UpsertSharedVendorSchoolData, FirebaseError, UpsertSharedVendorSchoolVariables>): UseDataConnectMutationResult<UpsertSharedVendorSchoolData, UpsertSharedVendorSchoolVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedVendorSchool(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedVendorSchoolData, FirebaseError, UpsertSharedVendorSchoolVariables>): UseDataConnectMutationResult<UpsertSharedVendorSchoolData, UpsertSharedVendorSchoolVariables>;
```

### Variables
The `UpsertSharedVendorSchool` Mutation requires an argument of type `UpsertSharedVendorSchoolVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedVendorSchoolVariables {
  vendorCode: string;
  schoolCode: string;
}
```
### Return Type
Recall that calling the `UpsertSharedVendorSchool` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedVendorSchool` Mutation is of type `UpsertSharedVendorSchoolData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedVendorSchoolData {
  sharedVendorSchool_upsert: SharedVendorSchool_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedVendorSchool`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedVendorSchoolVariables } from '@dataconnect/generated';
import { useUpsertSharedVendorSchool } from '@dataconnect/generated/react'

export default function UpsertSharedVendorSchoolComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedVendorSchool();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedVendorSchool(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedVendorSchool(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedVendorSchool(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedVendorSchool` Mutation requires an argument of type `UpsertSharedVendorSchoolVariables`:
  const upsertSharedVendorSchoolVars: UpsertSharedVendorSchoolVariables = {
    vendorCode: ..., 
    schoolCode: ..., 
  };
  mutation.mutate(upsertSharedVendorSchoolVars);
  // Variables can be defined inline as well.
  mutation.mutate({ vendorCode: ..., schoolCode: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedVendorSchoolVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedVendorSchool_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedPtCodeUsageHistory
You can execute the `UpsertSharedPtCodeUsageHistory` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedPtCodeUsageHistory(options?: useDataConnectMutationOptions<UpsertSharedPtCodeUsageHistoryData, FirebaseError, UpsertSharedPtCodeUsageHistoryVariables>): UseDataConnectMutationResult<UpsertSharedPtCodeUsageHistoryData, UpsertSharedPtCodeUsageHistoryVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedPtCodeUsageHistory(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedPtCodeUsageHistoryData, FirebaseError, UpsertSharedPtCodeUsageHistoryVariables>): UseDataConnectMutationResult<UpsertSharedPtCodeUsageHistoryData, UpsertSharedPtCodeUsageHistoryVariables>;
```

### Variables
The `UpsertSharedPtCodeUsageHistory` Mutation requires an argument of type `UpsertSharedPtCodeUsageHistoryVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedPtCodeUsageHistoryVariables {
  ptCode: string;
  sessionYear: string;
}
```
### Return Type
Recall that calling the `UpsertSharedPtCodeUsageHistory` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedPtCodeUsageHistory` Mutation is of type `UpsertSharedPtCodeUsageHistoryData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedPtCodeUsageHistoryData {
  sharedPtCodeUsageHistory_upsert: SharedPtCodeUsageHistory_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedPtCodeUsageHistory`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedPtCodeUsageHistoryVariables } from '@dataconnect/generated';
import { useUpsertSharedPtCodeUsageHistory } from '@dataconnect/generated/react'

export default function UpsertSharedPtCodeUsageHistoryComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedPtCodeUsageHistory();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedPtCodeUsageHistory(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedPtCodeUsageHistory(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedPtCodeUsageHistory(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedPtCodeUsageHistory` Mutation requires an argument of type `UpsertSharedPtCodeUsageHistoryVariables`:
  const upsertSharedPtCodeUsageHistoryVars: UpsertSharedPtCodeUsageHistoryVariables = {
    ptCode: ..., 
    sessionYear: ..., 
  };
  mutation.mutate(upsertSharedPtCodeUsageHistoryVars);
  // Variables can be defined inline as well.
  mutation.mutate({ ptCode: ..., sessionYear: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedPtCodeUsageHistoryVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedPtCodeUsageHistory_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedExecutive
You can execute the `UpsertSharedExecutive` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedExecutive(options?: useDataConnectMutationOptions<UpsertSharedExecutiveData, FirebaseError, UpsertSharedExecutiveVariables>): UseDataConnectMutationResult<UpsertSharedExecutiveData, UpsertSharedExecutiveVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedExecutive(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedExecutiveData, FirebaseError, UpsertSharedExecutiveVariables>): UseDataConnectMutationResult<UpsertSharedExecutiveData, UpsertSharedExecutiveVariables>;
```

### Variables
The `UpsertSharedExecutive` Mutation requires an argument of type `UpsertSharedExecutiveVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedExecutiveVariables {
  incumbentCode: string;
  name: string;
  mobile?: string | null;
  email?: string | null;
  baseLocation?: string | null;
}
```
### Return Type
Recall that calling the `UpsertSharedExecutive` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedExecutive` Mutation is of type `UpsertSharedExecutiveData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedExecutiveData {
  sharedExecutive_upsert: SharedExecutive_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedExecutive`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedExecutiveVariables } from '@dataconnect/generated';
import { useUpsertSharedExecutive } from '@dataconnect/generated/react'

export default function UpsertSharedExecutiveComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedExecutive();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedExecutive(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedExecutive(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedExecutive(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedExecutive` Mutation requires an argument of type `UpsertSharedExecutiveVariables`:
  const upsertSharedExecutiveVars: UpsertSharedExecutiveVariables = {
    incumbentCode: ..., 
    name: ..., 
    mobile: ..., // optional
    email: ..., // optional
    baseLocation: ..., // optional
  };
  mutation.mutate(upsertSharedExecutiveVars);
  // Variables can be defined inline as well.
  mutation.mutate({ incumbentCode: ..., name: ..., mobile: ..., email: ..., baseLocation: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedExecutiveVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedExecutive_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedSchoolExecutiveDefault
You can execute the `UpsertSharedSchoolExecutiveDefault` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedSchoolExecutiveDefault(options?: useDataConnectMutationOptions<UpsertSharedSchoolExecutiveDefaultData, FirebaseError, UpsertSharedSchoolExecutiveDefaultVariables>): UseDataConnectMutationResult<UpsertSharedSchoolExecutiveDefaultData, UpsertSharedSchoolExecutiveDefaultVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedSchoolExecutiveDefault(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedSchoolExecutiveDefaultData, FirebaseError, UpsertSharedSchoolExecutiveDefaultVariables>): UseDataConnectMutationResult<UpsertSharedSchoolExecutiveDefaultData, UpsertSharedSchoolExecutiveDefaultVariables>;
```

### Variables
The `UpsertSharedSchoolExecutiveDefault` Mutation requires an argument of type `UpsertSharedSchoolExecutiveDefaultVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedSchoolExecutiveDefaultVariables {
  prCode: string;
  incumbentCode?: string | null;
  name: string;
}
```
### Return Type
Recall that calling the `UpsertSharedSchoolExecutiveDefault` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedSchoolExecutiveDefault` Mutation is of type `UpsertSharedSchoolExecutiveDefaultData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedSchoolExecutiveDefaultData {
  sharedSchoolExecutiveDefault_upsert: SharedSchoolExecutiveDefault_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedSchoolExecutiveDefault`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedSchoolExecutiveDefaultVariables } from '@dataconnect/generated';
import { useUpsertSharedSchoolExecutiveDefault } from '@dataconnect/generated/react'

export default function UpsertSharedSchoolExecutiveDefaultComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedSchoolExecutiveDefault();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedSchoolExecutiveDefault(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedSchoolExecutiveDefault(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedSchoolExecutiveDefault(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedSchoolExecutiveDefault` Mutation requires an argument of type `UpsertSharedSchoolExecutiveDefaultVariables`:
  const upsertSharedSchoolExecutiveDefaultVars: UpsertSharedSchoolExecutiveDefaultVariables = {
    prCode: ..., 
    incumbentCode: ..., // optional
    name: ..., 
  };
  mutation.mutate(upsertSharedSchoolExecutiveDefaultVars);
  // Variables can be defined inline as well.
  mutation.mutate({ prCode: ..., incumbentCode: ..., name: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedSchoolExecutiveDefaultVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedSchoolExecutiveDefault_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedOrderSchoolExecutive
You can execute the `UpsertSharedOrderSchoolExecutive` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedOrderSchoolExecutive(options?: useDataConnectMutationOptions<UpsertSharedOrderSchoolExecutiveData, FirebaseError, UpsertSharedOrderSchoolExecutiveVariables>): UseDataConnectMutationResult<UpsertSharedOrderSchoolExecutiveData, UpsertSharedOrderSchoolExecutiveVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedOrderSchoolExecutive(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedOrderSchoolExecutiveData, FirebaseError, UpsertSharedOrderSchoolExecutiveVariables>): UseDataConnectMutationResult<UpsertSharedOrderSchoolExecutiveData, UpsertSharedOrderSchoolExecutiveVariables>;
```

### Variables
The `UpsertSharedOrderSchoolExecutive` Mutation requires an argument of type `UpsertSharedOrderSchoolExecutiveVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedOrderSchoolExecutiveVariables {
  orderSheet1Id: number;
  schoolCode: string;
  incumbentCode?: string | null;
  name: string;
  executiveSource?: string | null;
  booksellerExecutiveId?: number | null;
  christianIncumbentId?: number | null;
}
```
### Return Type
Recall that calling the `UpsertSharedOrderSchoolExecutive` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedOrderSchoolExecutive` Mutation is of type `UpsertSharedOrderSchoolExecutiveData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedOrderSchoolExecutiveData {
  sharedOrderSchoolExecutive_upsert: SharedOrderSchoolExecutive_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedOrderSchoolExecutive`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedOrderSchoolExecutiveVariables } from '@dataconnect/generated';
import { useUpsertSharedOrderSchoolExecutive } from '@dataconnect/generated/react'

export default function UpsertSharedOrderSchoolExecutiveComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedOrderSchoolExecutive();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedOrderSchoolExecutive(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedOrderSchoolExecutive(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedOrderSchoolExecutive(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedOrderSchoolExecutive` Mutation requires an argument of type `UpsertSharedOrderSchoolExecutiveVariables`:
  const upsertSharedOrderSchoolExecutiveVars: UpsertSharedOrderSchoolExecutiveVariables = {
    orderSheet1Id: ..., 
    schoolCode: ..., 
    incumbentCode: ..., // optional
    name: ..., 
    executiveSource: ..., // optional
    booksellerExecutiveId: ..., // optional
    christianIncumbentId: ..., // optional
  };
  mutation.mutate(upsertSharedOrderSchoolExecutiveVars);
  // Variables can be defined inline as well.
  mutation.mutate({ orderSheet1Id: ..., schoolCode: ..., incumbentCode: ..., name: ..., executiveSource: ..., booksellerExecutiveId: ..., christianIncumbentId: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedOrderSchoolExecutiveVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedOrderSchoolExecutive_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedBooksellerExecutive
You can execute the `UpsertSharedBooksellerExecutive` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedBooksellerExecutive(options?: useDataConnectMutationOptions<UpsertSharedBooksellerExecutiveData, FirebaseError, UpsertSharedBooksellerExecutiveVariables>): UseDataConnectMutationResult<UpsertSharedBooksellerExecutiveData, UpsertSharedBooksellerExecutiveVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedBooksellerExecutive(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedBooksellerExecutiveData, FirebaseError, UpsertSharedBooksellerExecutiveVariables>): UseDataConnectMutationResult<UpsertSharedBooksellerExecutiveData, UpsertSharedBooksellerExecutiveVariables>;
```

### Variables
The `UpsertSharedBooksellerExecutive` Mutation requires an argument of type `UpsertSharedBooksellerExecutiveVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedBooksellerExecutiveVariables {
  pbsCode: string;
  incumbentCode: string;
  name: string;
  designation?: string | null;
  contact1?: string | null;
  contact2?: string | null;
  email?: string | null;
  sourceSpreadsheetId: string;
  sourceSheetId: number;
  sourceSheetRow: number;
  sourceValues: unknown;
}
```
### Return Type
Recall that calling the `UpsertSharedBooksellerExecutive` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedBooksellerExecutive` Mutation is of type `UpsertSharedBooksellerExecutiveData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedBooksellerExecutiveData {
  sharedBooksellerExecutive_upsert: SharedBooksellerExecutive_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedBooksellerExecutive`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedBooksellerExecutiveVariables } from '@dataconnect/generated';
import { useUpsertSharedBooksellerExecutive } from '@dataconnect/generated/react'

export default function UpsertSharedBooksellerExecutiveComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedBooksellerExecutive();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedBooksellerExecutive(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedBooksellerExecutive(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedBooksellerExecutive(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedBooksellerExecutive` Mutation requires an argument of type `UpsertSharedBooksellerExecutiveVariables`:
  const upsertSharedBooksellerExecutiveVars: UpsertSharedBooksellerExecutiveVariables = {
    pbsCode: ..., 
    incumbentCode: ..., 
    name: ..., 
    designation: ..., // optional
    contact1: ..., // optional
    contact2: ..., // optional
    email: ..., // optional
    sourceSpreadsheetId: ..., 
    sourceSheetId: ..., 
    sourceSheetRow: ..., 
    sourceValues: ..., 
  };
  mutation.mutate(upsertSharedBooksellerExecutiveVars);
  // Variables can be defined inline as well.
  mutation.mutate({ pbsCode: ..., incumbentCode: ..., name: ..., designation: ..., contact1: ..., contact2: ..., email: ..., sourceSpreadsheetId: ..., sourceSheetId: ..., sourceSheetRow: ..., sourceValues: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedBooksellerExecutiveVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedBooksellerExecutive_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedSchoolWiseDiscount
You can execute the `UpsertSharedSchoolWiseDiscount` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedSchoolWiseDiscount(options?: useDataConnectMutationOptions<UpsertSharedSchoolWiseDiscountData, FirebaseError, UpsertSharedSchoolWiseDiscountVariables>): UseDataConnectMutationResult<UpsertSharedSchoolWiseDiscountData, UpsertSharedSchoolWiseDiscountVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedSchoolWiseDiscount(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedSchoolWiseDiscountData, FirebaseError, UpsertSharedSchoolWiseDiscountVariables>): UseDataConnectMutationResult<UpsertSharedSchoolWiseDiscountData, UpsertSharedSchoolWiseDiscountVariables>;
```

### Variables
The `UpsertSharedSchoolWiseDiscount` Mutation requires an argument of type `UpsertSharedSchoolWiseDiscountVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedSchoolWiseDiscountVariables {
  sourceSpreadsheetId: string;
  sourceSheetId: number;
  sourceRow: number;
  prCode?: string | null;
  ptCode?: string | null;
  schoolName?: string | null;
  district?: string | null;
  state?: string | null;
  billingToWhom?: string | null;
  bookseller?: string | null;
  discount?: string | null;
  groupCode?: string | null;
  groupName?: string | null;
  importedAt: TimestampString;
}
```
### Return Type
Recall that calling the `UpsertSharedSchoolWiseDiscount` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedSchoolWiseDiscount` Mutation is of type `UpsertSharedSchoolWiseDiscountData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedSchoolWiseDiscountData {
  sharedSchoolWiseDiscount_upsert: SharedSchoolWiseDiscount_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedSchoolWiseDiscount`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedSchoolWiseDiscountVariables } from '@dataconnect/generated';
import { useUpsertSharedSchoolWiseDiscount } from '@dataconnect/generated/react'

export default function UpsertSharedSchoolWiseDiscountComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedSchoolWiseDiscount();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedSchoolWiseDiscount(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedSchoolWiseDiscount(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedSchoolWiseDiscount(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedSchoolWiseDiscount` Mutation requires an argument of type `UpsertSharedSchoolWiseDiscountVariables`:
  const upsertSharedSchoolWiseDiscountVars: UpsertSharedSchoolWiseDiscountVariables = {
    sourceSpreadsheetId: ..., 
    sourceSheetId: ..., 
    sourceRow: ..., 
    prCode: ..., // optional
    ptCode: ..., // optional
    schoolName: ..., // optional
    district: ..., // optional
    state: ..., // optional
    billingToWhom: ..., // optional
    bookseller: ..., // optional
    discount: ..., // optional
    groupCode: ..., // optional
    groupName: ..., // optional
    importedAt: ..., 
  };
  mutation.mutate(upsertSharedSchoolWiseDiscountVars);
  // Variables can be defined inline as well.
  mutation.mutate({ sourceSpreadsheetId: ..., sourceSheetId: ..., sourceRow: ..., prCode: ..., ptCode: ..., schoolName: ..., district: ..., state: ..., billingToWhom: ..., bookseller: ..., discount: ..., groupCode: ..., groupName: ..., importedAt: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedSchoolWiseDiscountVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedSchoolWiseDiscount_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## DeleteSharedBooksellerExecutive
You can execute the `DeleteSharedBooksellerExecutive` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useDeleteSharedBooksellerExecutive(options?: useDataConnectMutationOptions<DeleteSharedBooksellerExecutiveData, FirebaseError, DeleteSharedBooksellerExecutiveVariables>): UseDataConnectMutationResult<DeleteSharedBooksellerExecutiveData, DeleteSharedBooksellerExecutiveVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useDeleteSharedBooksellerExecutive(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteSharedBooksellerExecutiveData, FirebaseError, DeleteSharedBooksellerExecutiveVariables>): UseDataConnectMutationResult<DeleteSharedBooksellerExecutiveData, DeleteSharedBooksellerExecutiveVariables>;
```

### Variables
The `DeleteSharedBooksellerExecutive` Mutation requires an argument of type `DeleteSharedBooksellerExecutiveVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface DeleteSharedBooksellerExecutiveVariables {
  sourceSpreadsheetId: string;
  sourceSheetId: number;
  sourceSheetRow: number;
}
```
### Return Type
Recall that calling the `DeleteSharedBooksellerExecutive` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `DeleteSharedBooksellerExecutive` Mutation is of type `DeleteSharedBooksellerExecutiveData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface DeleteSharedBooksellerExecutiveData {
  sharedBooksellerExecutive_delete?: SharedBooksellerExecutive_Key | null;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `DeleteSharedBooksellerExecutive`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, DeleteSharedBooksellerExecutiveVariables } from '@dataconnect/generated';
import { useDeleteSharedBooksellerExecutive } from '@dataconnect/generated/react'

export default function DeleteSharedBooksellerExecutiveComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useDeleteSharedBooksellerExecutive();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useDeleteSharedBooksellerExecutive(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useDeleteSharedBooksellerExecutive(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useDeleteSharedBooksellerExecutive(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useDeleteSharedBooksellerExecutive` Mutation requires an argument of type `DeleteSharedBooksellerExecutiveVariables`:
  const deleteSharedBooksellerExecutiveVars: DeleteSharedBooksellerExecutiveVariables = {
    sourceSpreadsheetId: ..., 
    sourceSheetId: ..., 
    sourceSheetRow: ..., 
  };
  mutation.mutate(deleteSharedBooksellerExecutiveVars);
  // Variables can be defined inline as well.
  mutation.mutate({ sourceSpreadsheetId: ..., sourceSheetId: ..., sourceSheetRow: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(deleteSharedBooksellerExecutiveVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedBooksellerExecutive_delete);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

## UpsertSharedChristianIncumbent
You can execute the `UpsertSharedChristianIncumbent` Mutation using the `UseMutationResult` object returned by the following Mutation hook function (which is defined in [dataconnect-generated/react/index.d.ts](./index.d.ts)):
```javascript
useUpsertSharedChristianIncumbent(options?: useDataConnectMutationOptions<UpsertSharedChristianIncumbentData, FirebaseError, UpsertSharedChristianIncumbentVariables>): UseDataConnectMutationResult<UpsertSharedChristianIncumbentData, UpsertSharedChristianIncumbentVariables>;
```
You can also pass in a `DataConnect` instance to the Mutation hook function.
```javascript
useUpsertSharedChristianIncumbent(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSharedChristianIncumbentData, FirebaseError, UpsertSharedChristianIncumbentVariables>): UseDataConnectMutationResult<UpsertSharedChristianIncumbentData, UpsertSharedChristianIncumbentVariables>;
```

### Variables
The `UpsertSharedChristianIncumbent` Mutation requires an argument of type `UpsertSharedChristianIncumbentVariables`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:

```javascript
export interface UpsertSharedChristianIncumbentVariables {
  organisationCode: string;
  incumbentCode: string;
  name: string;
  religiousHierarchy1?: string | null;
  religiousHierarchy2?: string | null;
  contact1?: string | null;
  contact2?: string | null;
  email?: string | null;
  sourceSpreadsheetId: string;
  sourceSheetId: number;
  sourceSheetRow: number;
  sourceValues: unknown;
  importedAt: TimestampString;
}
```
### Return Type
Recall that calling the `UpsertSharedChristianIncumbent` Mutation hook function returns a `UseMutationResult` object. This object holds the state of your Mutation, including whether the Mutation is loading, has completed, or has succeeded/failed, among other things.

To check the status of a Mutation, use the `UseMutationResult.status` field. You can also check for pending / success / error status using the `UseMutationResult.isPending`, `UseMutationResult.isSuccess`, and `UseMutationResult.isError` fields.

To execute the Mutation, call `UseMutationResult.mutate()`. This function executes the Mutation, but does not return the data from the Mutation.

To access the data returned by a Mutation, use the `UseMutationResult.data` field. The data for the `UpsertSharedChristianIncumbent` Mutation is of type `UpsertSharedChristianIncumbentData`, which is defined in [dataconnect-generated/index.d.ts](../index.d.ts). It has the following fields:
```javascript
export interface UpsertSharedChristianIncumbentData {
  sharedChristianIncumbent_upsert: SharedChristianIncumbent_Key;
}
```

To learn more about the `UseMutationResult` object, see the [TanStack React Query documentation](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

### Using `UpsertSharedChristianIncumbent`'s Mutation hook function

```javascript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, UpsertSharedChristianIncumbentVariables } from '@dataconnect/generated';
import { useUpsertSharedChristianIncumbent } from '@dataconnect/generated/react'

export default function UpsertSharedChristianIncumbentComponent() {
  // Call the Mutation hook function to get a `UseMutationResult` object which holds the state of your Mutation.
  const mutation = useUpsertSharedChristianIncumbent();

  // You can also pass in a `DataConnect` instance to the Mutation hook function.
  const dataConnect = getDataConnect(connectorConfig);
  const mutation = useUpsertSharedChristianIncumbent(dataConnect);

  // You can also pass in a `useDataConnectMutationOptions` object to the Mutation hook function.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedChristianIncumbent(options);

  // You can also pass both a `DataConnect` instance and a `useDataConnectMutationOptions` object.
  const dataConnect = getDataConnect(connectorConfig);
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  const mutation = useUpsertSharedChristianIncumbent(dataConnect, options);

  // After calling the Mutation hook function, you must call `UseMutationResult.mutate()` to execute the Mutation.
  // The `useUpsertSharedChristianIncumbent` Mutation requires an argument of type `UpsertSharedChristianIncumbentVariables`:
  const upsertSharedChristianIncumbentVars: UpsertSharedChristianIncumbentVariables = {
    organisationCode: ..., 
    incumbentCode: ..., 
    name: ..., 
    religiousHierarchy1: ..., // optional
    religiousHierarchy2: ..., // optional
    contact1: ..., // optional
    contact2: ..., // optional
    email: ..., // optional
    sourceSpreadsheetId: ..., 
    sourceSheetId: ..., 
    sourceSheetRow: ..., 
    sourceValues: ..., 
    importedAt: ..., 
  };
  mutation.mutate(upsertSharedChristianIncumbentVars);
  // Variables can be defined inline as well.
  mutation.mutate({ organisationCode: ..., incumbentCode: ..., name: ..., religiousHierarchy1: ..., religiousHierarchy2: ..., contact1: ..., contact2: ..., email: ..., sourceSpreadsheetId: ..., sourceSheetId: ..., sourceSheetRow: ..., sourceValues: ..., importedAt: ..., });

  // You can also pass in a `useDataConnectMutationOptions` object to `UseMutationResult.mutate()`.
  const options = {
    onSuccess: () => { console.log('Mutation succeeded!'); }
  };
  mutation.mutate(upsertSharedChristianIncumbentVars, options);

  // Then, you can render your component dynamically based on the status of the Mutation.
  if (mutation.isPending) {
    return <div>Loading...</div>;
  }

  if (mutation.isError) {
    return <div>Error: {mutation.error.message}</div>;
  }

  // If the Mutation is successful, you can access the data returned using the `UseMutationResult.data` field.
  if (mutation.isSuccess) {
    console.log(mutation.data.sharedChristianIncumbent_upsert);
  }
  return <div>Mutation execution {mutation.isSuccess ? 'successful' : 'failed'}!</div>;
}
```

