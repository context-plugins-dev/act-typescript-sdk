import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ActivitySeries } from "./resources/activity-series.js";
import { Analytics } from "./resources/analytics.js";
import { Calendar } from "./resources/calendar.js";
import { Companies } from "./resources/companies.js";
import { Configurations } from "./resources/configurations.js";
import { Contacts } from "./resources/contacts.js";
import { Cors } from "./resources/cors.js";
import { CustomEntities } from "./resources/custom-entities.js";
import { Database } from "./resources/database.js";
import { DocumentTypes } from "./resources/document-types.js";
import { Documents } from "./resources/documents.js";
import { Geographics } from "./resources/geographics.js";
import { Groups } from "./resources/groups.js";
import { HistoryTypes } from "./resources/history-types.js";
import { History } from "./resources/history.js";
import { Import } from "./resources/import.js";
import { MarketingAutomations } from "./resources/marketing-automations.js";
import { MetadataInfo } from "./resources/metadata-info.js";
import { Notes } from "./resources/notes.js";
import { Opportunities } from "./resources/opportunities.js";
import { Preferences } from "./resources/preferences.js";
import { Products } from "./resources/products.js";
import { SecondaryContacts } from "./resources/secondary-contacts.js";
import { SupplementalFiles } from "./resources/supplemental-files.js";
import { SyncData } from "./resources/sync-data.js";
import { System } from "./resources/system.js";
import { TaskTypes } from "./resources/task-types.js";
import { Tasks } from "./resources/tasks.js";
import { Teams } from "./resources/teams.js";
import { Users } from "./resources/users.js";
import { Webhooks } from "./resources/webhooks.js";
import { buildServers, type Servers } from "./servers.js";

export class ActClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  #activitySeries?: ActivitySeries;
  #analytics?: Analytics;
  #calendar?: Calendar;
  #companies?: Companies;
  #configurations?: Configurations;
  #contacts?: Contacts;
  #cors?: Cors;
  #customEntities?: CustomEntities;
  #database?: Database;
  #documentTypes?: DocumentTypes;
  #documents?: Documents;
  #geographics?: Geographics;
  #groups?: Groups;
  #history?: History;
  #historyTypes?: HistoryTypes;
  #import?: Import;
  #marketingAutomations?: MarketingAutomations;
  #metadataInfo?: MetadataInfo;
  #notes?: Notes;
  #opportunities?: Opportunities;
  #preferences?: Preferences;
  #products?: Products;
  #secondaryContacts?: SecondaryContacts;
  #supplementalFiles?: SupplementalFiles;
  #syncData?: SyncData;
  #system?: System;
  #taskTypes?: TaskTypes;
  #tasks?: Tasks;
  #teams?: Teams;
  #users?: Users;
  #webhooks?: Webhooks;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "ACT_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "ActClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);
  }

  get activitySeries(): ActivitySeries {
    return (this.#activitySeries ??= new ActivitySeries(this.#rawClient, this.#servers));
  }

  get analytics(): Analytics {
    return (this.#analytics ??= new Analytics(this.#rawClient, this.#servers));
  }

  get calendar(): Calendar {
    return (this.#calendar ??= new Calendar(this.#rawClient, this.#servers));
  }

  get companies(): Companies {
    return (this.#companies ??= new Companies(this.#rawClient, this.#servers));
  }

  get configurations(): Configurations {
    return (this.#configurations ??= new Configurations(this.#rawClient, this.#servers));
  }

  get contacts(): Contacts {
    return (this.#contacts ??= new Contacts(this.#rawClient, this.#servers));
  }

  get cors(): Cors {
    return (this.#cors ??= new Cors(this.#rawClient, this.#servers));
  }

  get customEntities(): CustomEntities {
    return (this.#customEntities ??= new CustomEntities(this.#rawClient, this.#servers));
  }

  get database(): Database {
    return (this.#database ??= new Database(this.#rawClient, this.#servers));
  }

  get documentTypes(): DocumentTypes {
    return (this.#documentTypes ??= new DocumentTypes(this.#rawClient, this.#servers));
  }

  get documents(): Documents {
    return (this.#documents ??= new Documents(this.#rawClient, this.#servers));
  }

  get geographics(): Geographics {
    return (this.#geographics ??= new Geographics(this.#rawClient, this.#servers));
  }

  get groups(): Groups {
    return (this.#groups ??= new Groups(this.#rawClient, this.#servers));
  }

  get history(): History {
    return (this.#history ??= new History(this.#rawClient, this.#servers));
  }

  get historyTypes(): HistoryTypes {
    return (this.#historyTypes ??= new HistoryTypes(this.#rawClient, this.#servers));
  }

  get import(): Import {
    return (this.#import ??= new Import(this.#rawClient, this.#servers));
  }

  get marketingAutomations(): MarketingAutomations {
    return (this.#marketingAutomations ??= new MarketingAutomations(this.#rawClient, this.#servers));
  }

  get metadataInfo(): MetadataInfo {
    return (this.#metadataInfo ??= new MetadataInfo(this.#rawClient, this.#servers));
  }

  get notes(): Notes {
    return (this.#notes ??= new Notes(this.#rawClient, this.#servers));
  }

  get opportunities(): Opportunities {
    return (this.#opportunities ??= new Opportunities(this.#rawClient, this.#servers));
  }

  get preferences(): Preferences {
    return (this.#preferences ??= new Preferences(this.#rawClient, this.#servers));
  }

  get products(): Products {
    return (this.#products ??= new Products(this.#rawClient, this.#servers));
  }

  get secondaryContacts(): SecondaryContacts {
    return (this.#secondaryContacts ??= new SecondaryContacts(this.#rawClient, this.#servers));
  }

  get supplementalFiles(): SupplementalFiles {
    return (this.#supplementalFiles ??= new SupplementalFiles(this.#rawClient, this.#servers));
  }

  get syncData(): SyncData {
    return (this.#syncData ??= new SyncData(this.#rawClient, this.#servers));
  }

  get system(): System {
    return (this.#system ??= new System(this.#rawClient, this.#servers));
  }

  get taskTypes(): TaskTypes {
    return (this.#taskTypes ??= new TaskTypes(this.#rawClient, this.#servers));
  }

  get tasks(): Tasks {
    return (this.#tasks ??= new Tasks(this.#rawClient, this.#servers));
  }

  get teams(): Teams {
    return (this.#teams ??= new Teams(this.#rawClient, this.#servers));
  }

  get users(): Users {
    return (this.#users ??= new Users(this.#rawClient, this.#servers));
  }

  get webhooks(): Webhooks {
    return (this.#webhooks ??= new Webhooks(this.#rawClient, this.#servers));
  }
}
