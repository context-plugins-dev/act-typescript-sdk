import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Gets the attachment referenced by this note. */
export type ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi = {
  /** Gets presentation name of the attachment. */
  displayName?: string;
  /** Gets the extension of the Attachment */
  fileExtension?: string;
  /** Gets a string representing the directory's full path. */
  fileName?: string;
  /** Gets the size (bytes) of the attachments. */
  fileSize?: number;
  /** Gets the displayable text representation of the attachment */
  fileSizeDisplay?: string;
  /** Gets the registered system file type name of the attachment */
  fileType?: string;
  /** Gets the last modified date of the attachment */
  lastModified?: Date;
  /**
   * Indicates whether the attachment is bound for the personal suppplemental files or the workgroup
   * supplemental files.
   */
  personal?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema: Schema<ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi> =
  s.object<ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi>(
    {
      displayName: s.optional(s.string()),
      fileExtension: s.optional(s.string()),
      fileName: s.optional(s.string()),
      fileSize: s.optional(s.int()),
      fileSizeDisplay: s.optional(s.string()),
      fileType: s.optional(s.string()),
      lastModified: s.optional(s.dateTime()),
      personal: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
