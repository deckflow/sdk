// Generated from the implemented Params/Result contract. Do not edit.
type SdkType3 = "file" | "folder" | "space";

type SdkType4 = "manager" | "reader" | "editor";

type SdkType2 = {
  spaceId: string;
  resourceType: SdkType3;
  resourceId: string;
  userId: string;
  role: SdkType4;
};

type SdkType6 = undefined | false | true;

type SdkType7 = undefined | null | string;

type SdkType5 = { appliesToDescendants?: SdkType6; expiredAt?: SdkType7 };

type SdkType1 = SdkType2 & SdkType5;

type SdkType8 = {
  id: string;
  spaceId: string;
  resourceType: SdkType3;
  resourceId: string;
  userId: string;
  role: SdkType4;
  appliesToDescendants: boolean;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  expiredAt?: SdkType7;
};

type SdkType10 = {
  spaceId: string;
  resourceType: SdkType3;
  resourceId: string;
};

type SdkType12 = undefined | number;

type SdkType11 = { _startIndex?: SdkType12; _maxResults?: SdkType12 };

type SdkType9 = SdkType10 & SdkType11;

type SdkType15 = {
  id: string;
  spaceId: string;
  resourceType: SdkType3;
  resourceId: string;
  userId: string;
  role: SdkType4;
  appliesToDescendants: boolean;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  expiredAt?: SdkType7;
};

type SdkType14 = SdkType15[];

type SdkType13 = { count: number; rows: SdkType14 };

type SdkType17 = {
  spaceId: string;
  id: string;
  role: SdkType4;
  expectedRowVersion: number;
};

type SdkType18 = { appliesToDescendants?: SdkType6; expiredAt?: SdkType7 };

type SdkType16 = SdkType17 & SdkType18;

type SdkType19 = {
  id: string;
  spaceId: string;
  resourceType: SdkType3;
  resourceId: string;
  userId: string;
  role: SdkType4;
  appliesToDescendants: boolean;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  expiredAt?: SdkType7;
};

type SdkType21 = { spaceId: string; id: string; expectedRowVersion: number };

type SdkType22 = {};

type SdkType20 = SdkType21 & SdkType22;

type SdkType24 = {};

type SdkType25 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType23 = SdkType24 & SdkType25;

type SdkType29 = "pending" | "recorded" | "restored";

type SdkType30 = null | string;

type SdkType28 = {
  id: string;
  albumId: string;
  title: string;
  cycle: number;
  reason: string;
  createdAt: string;
  status: SdkType29;
  restoredAt: SdkType30;
  restoredBy: SdkType30;
};

type SdkType27 = SdkType28[];

type SdkType26 = { count: number; rows: SdkType27 };

type SdkType31 = { model: string; pk: string };

type SdkType32 = { _startIndex: number; _maxResults: number; _sort: string };

type SdkType36 =
  | "NOT_CREATED"
  | "NOT_PAID"
  | "PAID"
  | "FINISHED"
  | "CLOSED"
  | "REFUNDED";

type SdkType37 = "ALIPAY" | "WECHAT" | "OFFLINE" | "PARTNER" | "STRIPE";

type SdkType38 =
  | "subscription_month_starter_t1"
  | "subscription_month_starter_t2"
  | "subscription_month_pro_t1"
  | "subscription_month_pro_t2"
  | "subscription_month_pro_t3"
  | "subscription_year_starter_t1"
  | "subscription_year_starter_t2"
  | "subscription_year_pro_t1"
  | "subscription_year_pro_t2"
  | "subscription_year_pro_t3"
  | "credit_charge_10"
  | "credit_charge_30"
  | "credit_charge_100"
  | "credit_charge_300"
  | "credit_charge_1000"
  | "freeNewbie"
  | "weekly"
  | "caseApprovePass"
  | "invite"
  | "beInvite"
  | "normal";

type SdkType39 = "cny" | "usd";

type SdkType42 = "admin" | "member";

type SdkType41 = {
  id: string;
  role: SdkType42;
  name: string;
  avatar: string;
  isGuest: boolean;
  clerkUserId?: SdkType7;
};

type SdkType40 = undefined | SdkType41;

type SdkType45 = "Free" | "Team" | "Paid";

type SdkType44 = {
  id: string;
  type: SdkType45;
  name: string;
  avatar?: SdkType7;
  isGuest: boolean;
};

type SdkType43 = undefined | SdkType44;

type SdkType35 = {
  id: string;
  amount: number;
  status: SdkType36;
  createdAt: string;
  updatedAt: string;
  spaceId: string;
  creatorId: string;
  customerId?: SdkType7;
  days: number;
  finishedAt?: SdkType7;
  subscriptionId?: SdkType7;
  platform: SdkType37;
  goodsId: SdkType38;
  outTradeNo?: SdkType7;
  currency: SdkType39;
  credits: number;
  sparks: number;
  generationId?: SdkType7;
  closedAt?: SdkType7;
  refundedAt?: SdkType7;
  invoiceSubject?: SdkType7;
  invoiced?: SdkType6;
  creator?: SdkType40;
  space?: SdkType43;
};

type SdkType34 = SdkType35[];

type SdkType33 = { rows: SdkType34; count: number };

type SdkType47 = { albumId: string; cycle: number };

type SdkType48 = {};

type SdkType46 = SdkType47 & SdkType48;

type SdkType49 = { restored: boolean };

type SdkType50 = { id: string };

type SdkType52 = undefined | null | "translation" | "generation" | "ttask";

type SdkType53 = "enabled" | "disabled";

type SdkType55 = { code: string; expiredAt: string };

type SdkType54 = undefined | null | SdkType55;

type SdkType57 = { [key: string]: unknown };

type SdkType56 = undefined | null | SdkType57;

type SdkType51 = {
  eventSequence: number;
  id: string;
  name: string;
  isGuest: boolean;
  type: SdkType45;
  cohort?: SdkType52;
  avatar?: SdkType7;
  ownerId: string;
  customerId?: SdkType7;
  status: SdkType53;
  userNum: number;
  boughtAt?: SdkType7;
  maxUsersNum: number;
  switchs: number;
  weeklyPackageReceivedAt?: SdkType7;
  freePackageReceivedAt?: SdkType7;
  inviteCode?: SdkType54;
  normalStorageMB: number;
  archiveStorageMB: number;
  regionId: string;
  storageProfile?: SdkType7;
  extra?: SdkType56;
  rowVersion: number;
  deletedAt?: SdkType7;
  readonly createdAt: string;
  readonly updatedAt: string;
  owner?: SdkType40;
  orderNum: number;
  orderAmount: string;
};

type SdkType58 = { _startIndex: number; _maxResults: number; _sort: string };

type SdkType61 = {
  eventSequence: number;
  id: string;
  name: string;
  isGuest: boolean;
  type: SdkType45;
  cohort?: SdkType52;
  avatar?: SdkType7;
  ownerId: string;
  customerId?: SdkType7;
  status: SdkType53;
  userNum: number;
  boughtAt?: SdkType7;
  maxUsersNum: number;
  switchs: number;
  weeklyPackageReceivedAt?: SdkType7;
  freePackageReceivedAt?: SdkType7;
  inviteCode?: SdkType54;
  normalStorageMB: number;
  archiveStorageMB: number;
  regionId: string;
  storageProfile?: SdkType7;
  extra?: SdkType56;
  rowVersion: number;
  deletedAt?: SdkType7;
  readonly createdAt: string;
  readonly updatedAt: string;
  owner?: SdkType40;
};

type SdkType60 = SdkType61[];

type SdkType59 = { rows: SdkType60; count: number };

type SdkType62 = { _startIndex: number; _maxResults: number; _sort: string };

type SdkType66 = string[];

type SdkType67 = undefined | string;

type SdkType68 =
  | "en"
  | "zh"
  | "zh-TW"
  | "de"
  | "ja"
  | "ko"
  | "es"
  | "fr"
  | "it"
  | "nl"
  | "pt";

type SdkType71 = 0 | 1;

type SdkType72 =
  | "ADD_SCENE_SEARCH"
  | "，ADD_SCENE_ACCOUNT_MIGRATION"
  | "ADD_SCENE_PROFILE_CARD"
  | "ADD_SCENE_QR_CODE"
  | "ADD_SCENE_PROFILE_LINK"
  | "ADD_SCENE_PROFILE_ITEM"
  | "ADD_SCENE_PAID"
  | "ADD_SCENE_WECHAT_ADVERTISEMENT"
  | "ADD_SCENE_REPRINT"
  | "ADD_SCENE_LIVESTREAM"
  | "ADD_SCENE_CHANNELS"
  | "ADD_SCENE_OTHERS";

type SdkType73 = 0 | 2 | 1;

type SdkType70 = {
  appid?: SdkType67;
  openid: string;
  nickname: string;
  country: string;
  province: string;
  subscribe: SdkType71;
  subscribe_scene: SdkType72;
  city: string;
  sex: SdkType73;
  headimgurl?: SdkType67;
  unionid?: SdkType67;
  errcode?: SdkType12;
  errmsg?: SdkType67;
};

type SdkType69 = undefined | null | SdkType70;

type SdkType65 = {
  id: string;
  clerkUserId?: SdkType7;
  isGuest: boolean;
  spaceIds: SdkType66;
  lastBoughtAt?: SdkType7;
  expiredAt?: SdkType7;
  name: string;
  avatar: string;
  avatarURL?: SdkType7;
  renamedAt?: SdkType7;
  avatarModifiedAt?: SdkType7;
  wechatUnionId?: SdkType7;
  mobileCountryCode?: SdkType7;
  mobile?: SdkType7;
  email?: SdkType7;
  status: SdkType53;
  role: SdkType42;
  loginTimes: number;
  referrerUserId?: SdkType7;
  referrerDeviceType?: SdkType7;
  lastSignedAt?: SdkType67;
  clientIp?: SdkType7;
  country?: SdkType7;
  province?: SdkType7;
  city?: SdkType7;
  distributorId?: SdkType7;
  activeAt?: SdkType7;
  deletedAt?: SdkType7;
  deletorId?: SdkType7;
  lang: SdkType68;
  wechatAccount?: SdkType69;
  readonly createdAt: string;
  readonly updatedAt: string;
};

type SdkType64 = SdkType65[];

type SdkType63 = { rows: SdkType64; count: number };

type SdkType78 = "disabled" | "pages" | "percent";

type SdkType79 = null | number;

type SdkType80 = "disabled" | "full" | "limited";

type SdkType81 = "disabled" | "static" | "dynamic";

type SdkType82 = string[];

type SdkType86 = "CNY" | "USD";

type SdkType85 = {
  durationDays: SdkType79;
  amountMinor: number;
  currency: SdkType86;
  enabled: boolean;
};

type SdkType87 = {};

type SdkType84 = SdkType85 & SdkType87;

type SdkType83 = SdkType84[];

type SdkType77 = {
  folderId: string;
  title: string;
  description: string;
  previewMode: SdkType78;
  previewValue: SdkType79;
  downloadPolicy: SdkType80;
  watermarkMode: SdkType81;
  watermarkText: SdkType30;
  paymentEnabled: boolean;
  voucherEnabled: boolean;
  customerEnabled: boolean;
  allowedCustomerLevelIds: SdkType82;
  freeFileIds: SdkType82;
  plans: SdkType83;
};

type SdkType89 = undefined | "public" | "registered" | "subscribed";

type SdkType92 = { [key: string]: unknown };

type SdkType91 = { [key: string]: SdkType92 };

type SdkType90 = undefined | SdkType91;

type SdkType95 = { uploadId: string };

type SdkType96 = {};

type SdkType94 = SdkType95 & SdkType96;

type SdkType93 = undefined | null | string | SdkType94;

type SdkType88 = {
  directoryVisibility?: SdkType89;
  documentPolicies?: SdkType90;
  avatarFileId?: SdkType93;
  coverAssetId?: SdkType7;
  theme?: SdkType67;
  freeSubscriptionEnabled?: SdkType6;
  publicEnabled?: SdkType6;
  publicExpiresAt?: SdkType7;
  paymentAfterPublic?: SdkType6;
};

type SdkType76 = SdkType77 & SdkType88;

type SdkType75 = { config: SdkType76; spaceId: string };

type SdkType97 = {
  idempotencyKey?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType74 = SdkType75 & SdkType97;

type SdkType99 = {
  rowVersion: number;
  reason: string;
  expiresAt: string;
  spaceId: string;
  albumId: string;
  subscriptionId: string;
};

type SdkType100 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType98 = SdkType99 & SdkType100;

type SdkType102 = {
  durationDays: number;
  quantity: number;
  spaceId: string;
  albumId: string;
};

type SdkType103 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType101 = SdkType102 & SdkType103;

type SdkType105 = { spaceId: string };

type SdkType106 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType104 = SdkType105 & SdkType106;

type SdkType108 = { spaceId: string; albumId: string };

type SdkType109 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType107 = SdkType108 & SdkType109;

type SdkType111 = { spaceId: string; albumId: string };

type SdkType112 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType110 = SdkType111 & SdkType112;

type SdkType114 = { spaceId: string; query: string };

type SdkType115 = {};

type SdkType113 = SdkType114 & SdkType115;

type SdkType117 = { spaceId: string; albumId: string; subscriptionId: string };

type SdkType118 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType116 = SdkType117 & SdkType118;

type SdkType120 = { spaceId: string; folderId: string };

type SdkType121 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType119 = SdkType120 & SdkType121;

type SdkType123 = { spaceId: string };

type SdkType124 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType122 = SdkType123 & SdkType124;

type SdkType126 = { spaceId: string };

type SdkType127 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType125 = SdkType126 & SdkType127;

type SdkType129 = {
  spaceId: string;
  albumId: string;
  start: string;
  end: string;
};

type SdkType130 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType128 = SdkType129 & SdkType130;

type SdkType132 = {
  config: SdkType76;
  rowVersion: number;
  spaceId: string;
  albumId: string;
};

type SdkType133 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType131 = SdkType132 & SdkType133;

type SdkType135 = { spaceId: string; albumId: string };

type SdkType136 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType134 = SdkType135 & SdkType136;

type SdkType138 = { spaceId: string; albumId: string; fileId: string };

type SdkType139 = {};

type SdkType137 = SdkType138 & SdkType139;

type SdkType141 = { spaceId: string; albumId: string };

type SdkType142 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType140 = SdkType141 & SdkType142;

type SdkType144 = { spaceId: string; levelId: string };

type SdkType145 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType143 = SdkType144 & SdkType145;

type SdkType147 = { spaceId: string; albumId: string };

type SdkType148 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType146 = SdkType147 & SdkType148;

type SdkType150 = {
  rowVersion: number;
  reason: string;
  spaceId: string;
  albumId: string;
  subscriptionId: string;
};

type SdkType151 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType149 = SdkType150 & SdkType151;

type SdkType153 = { spaceId: string; albumId: string; voucherId: string };

type SdkType154 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType152 = SdkType153 & SdkType154;

type SdkType157 = "disabled" | "active";

type SdkType156 = {
  userId: string;
  levelId: string;
  status: SdkType157;
  expiresAt: SdkType30;
  spaceId: string;
};

type SdkType158 = {
  rowVersion?: SdkType12;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType155 = SdkType156 & SdkType158;

type SdkType160 = { name: string; spaceId: string };

type SdkType161 = {
  levelId?: SdkType67;
  rowVersion?: SdkType12;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType159 = SdkType160 & SdkType161;

type SdkType163 = { spaceId: string; albumId: string };

type SdkType164 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType162 = SdkType163 & SdkType164;

type SdkType166 = { spaceId: string; albumId: string };

type SdkType167 = { userId?: SdkType67; offset?: SdkType12; limit?: SdkType12 };

type SdkType165 = SdkType166 & SdkType167;

type SdkType169 = { spaceId: string; albumId: string; voucherId: string };

type SdkType170 = {};

type SdkType168 = SdkType169 & SdkType170;

type SdkType172 = { spaceId: string; albumId: string };

type SdkType173 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType171 = SdkType172 & SdkType173;

type SdkType176 = "stripe" | "alipay" | "wechat";

type SdkType175 = {
  planId: string;
  requestId: string;
  provider: SdkType176;
  albumId: string;
};

type SdkType177 = {
  offset?: SdkType12;
  limit?: SdkType12;
  _debugger?: SdkType67;
};

type SdkType174 = SdkType175 & SdkType177;

type SdkType179 = { albumId: string; orderId: string };

type SdkType180 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType178 = SdkType179 & SdkType180;

type SdkType182 = { spaceId: string; albumId: string };

type SdkType183 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType181 = SdkType182 & SdkType183;

type SdkType188 = { action: "none" };

type SdkType189 = {};

type SdkType187 = SdkType188 & SdkType189;

type SdkType191 = { action: "revoke" };

type SdkType192 = {};

type SdkType190 = SdkType191 & SdkType192;

type SdkType194 = { action: "adjust"; expiresAt: string };

type SdkType195 = {};

type SdkType193 = SdkType194 & SdkType195;

type SdkType186 = SdkType187 | SdkType190 | SdkType193;

type SdkType185 = {
  requestId: string;
  rowVersion: number;
  amountMinor: number;
  reason: string;
  effect: SdkType186;
  spaceId: string;
  albumId: string;
  orderId: string;
};

type SdkType196 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType184 = SdkType185 & SdkType196;

type SdkType198 = { spaceId: string; albumId: string };

type SdkType199 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType197 = SdkType198 & SdkType199;

type SdkType201 = { albumId: string };

type SdkType202 = {
  folderId?: SdkType67;
  code?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType200 = SdkType201 & SdkType202;

type SdkType204 = null | "fixed" | "customer" | "free" | "permanent";

type SdkType205 =
  | "none"
  | "revoked"
  | "expired"
  | "effective"
  | "customer_ineligible";

type SdkType207 = { expiresAt: SdkType30 };

type SdkType206 = null | SdkType207;

type SdkType208 = {
  payment: boolean;
  voucher: boolean;
  customer: boolean;
  free?: SdkType6;
};

type SdkType203 = {
  type: SdkType204;
  effective: boolean;
  state: SdkType205;
  expiresAt: SdkType30;
  rowVersion: number;
  customerEligible: boolean;
  publicAccess: SdkType206;
  allowedMethods: SdkType208;
};

type SdkType210 = { albumId: string };

type SdkType211 = {
  folderId?: SdkType67;
  code?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType209 = SdkType210 & SdkType211;

type SdkType213 = "active" | "paused" | "stopped";

type SdkType217 = SdkType176[];

type SdkType216 = undefined | SdkType217;

type SdkType215 = {
  id: string;
  durationDays: SdkType79;
  amountMinor: number;
  currency: string;
  providers?: SdkType216;
};

type SdkType214 = SdkType215[];

type SdkType218 = undefined | "disabled" | "pages" | "percent";

type SdkType219 = undefined | null | number;

type SdkType220 = undefined | "disabled" | "full" | "limited";

type SdkType221 = undefined | "disabled" | "static" | "dynamic";

type SdkType224 = { id: string; name: string };

type SdkType223 = SdkType224[];

type SdkType222 = undefined | SdkType223;

type SdkType212 = {
  id: string;
  title: string;
  description: string;
  status: SdkType213;
  entitlement: SdkType203;
  plans: SdkType214;
  avatar?: SdkType7;
  coverAssetId?: SdkType7;
  theme?: SdkType67;
  previewMode?: SdkType218;
  previewValue?: SdkType219;
  downloadPolicy?: SdkType220;
  watermarkMode?: SdkType221;
  freeDocuments?: SdkType222;
};

type SdkType226 = { albumId: string };

type SdkType227 = {
  folderId?: SdkType67;
  code?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType225 = SdkType226 & SdkType227;

type SdkType231 = "folder" | "document";

type SdkType230 = {
  id: string;
  name: string;
  type: SdkType231;
  avatar?: SdkType7;
};

type SdkType229 = SdkType230[];

type SdkType228 = { rows: SdkType229; hasMore: boolean };

type SdkType233 = { albumId: string; fileId: string };

type SdkType234 = {
  folderId?: SdkType67;
  code?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType232 = SdkType233 & SdkType234;

type SdkType235 = { url: string; filename: string };

type SdkType237 = { code: string; albumId: string };

type SdkType238 = {
  folderId?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType236 = SdkType237 & SdkType238;

type SdkType241 = "other" | "copyright" | "harmful" | "spam";

type SdkType240 = { albumId: string; reason: SdkType241 };

type SdkType242 = {};

type SdkType239 = SdkType240 & SdkType242;

type SdkType243 = { duplicate: boolean; suspended: boolean };

type SdkType245 = { albumId: string };

type SdkType246 = {
  folderId?: SdkType67;
  code?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType244 = SdkType245 & SdkType246;

type SdkType248 = { albumId: string };

type SdkType249 = {
  folderId?: SdkType67;
  code?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType247 = SdkType248 & SdkType249;

type SdkType251 = { albumId: string; fileId: string };

type SdkType252 = {
  folderId?: SdkType67;
  code?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType250 = SdkType251 & SdkType252;

type SdkType254 = "locked" | "full" | "partial";

type SdkType256 = { index: number; url: string };

type SdkType255 = SdkType256[];

type SdkType258 = { pages: number; kept: number };

type SdkType257 = undefined | null | SdkType258;

type SdkType253 = {
  level: SdkType254;
  pages: SdkType255;
  totalPages: number;
  canDownload: boolean;
  previewCut?: SdkType257;
  unsupported?: SdkType6;
  preparing?: SdkType6;
  renderFailed?: SdkType6;
  body?: SdkType67;
  bodyUrl?: SdkType67;
  bodyFormat?: SdkType67;
  watermarkText?: SdkType67;
};

type SdkType261 = "read" | "write";

type SdkType260 = { name: string; scope: SdkType261 };

type SdkType262 = { expiredAt?: SdkType7 };

type SdkType259 = SdkType260 & SdkType262;

type SdkType263 = {
  id: string;
  name: string;
  scope: SdkType261;
  prefix: string;
  createdAt: string;
  secret: string;
  expiredAt?: SdkType7;
  revokedAt?: SdkType7;
  lastUsedAt?: SdkType7;
};

type SdkType265 = {};

type SdkType266 = { _startIndex?: SdkType12; _maxResults?: SdkType12 };

type SdkType264 = SdkType265 & SdkType266;

type SdkType269 = {
  id: string;
  name: string;
  scope: SdkType261;
  prefix: string;
  createdAt: string;
  expiredAt?: SdkType7;
  revokedAt?: SdkType7;
  lastUsedAt?: SdkType7;
};

type SdkType268 = SdkType269[];

type SdkType267 = { count: number; rows: SdkType268 };

type SdkType271 = { id: string };

type SdkType272 = {};

type SdkType270 = SdkType271 & SdkType272;

type SdkType274 = {
  spaceId: string;
  fileId: string;
  revisionId: string;
  artifactId: string;
};

type SdkType275 = { itemId?: SdkType67; offset?: SdkType12; limit?: SdkType12 };

type SdkType273 = SdkType274 & SdkType275;

type SdkType276 = {
  url: string;
  bytes: number;
  mediaType: string;
  sha256: string;
};

type SdkType277 = {
  id: string;
  sourceRevisionId: string;
  type: string;
  status: string;
  fileId?: SdkType7;
  operationId?: SdkType67;
  storageKind?: SdkType67;
  format?: SdkType7;
  variantKey?: SdkType7;
  regenerable?: SdkType6;
  generator?: SdkType7;
  generatorVersion?: SdkType7;
};

type SdkType280 = {
  id: string;
  artifactId: string;
  ordinal: number;
  pageIndex?: SdkType219;
  assetIndex?: SdkType219;
  format?: SdkType7;
  mediaType?: SdkType7;
  locator?: SdkType56;
  data?: unknown;
  dataLocator?: SdkType7;
};

type SdkType279 = SdkType280[];

type SdkType278 = { count: number; rows: SdkType279 };

type SdkType282 = { spaceId: string; fileId: string; revisionId: string };

type SdkType283 = {
  artifactId?: SdkType67;
  itemId?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType281 = SdkType282 & SdkType283;

type SdkType285 = SdkType277[];

type SdkType284 = { count: number; rows: SdkType285 };

type SdkType286 = {
  id: string;
  spaceId: string;
  targetType: string;
  targetId: string;
  status: string;
  phase: string;
  attempts: number;
  createdAt: string;
  updatedAt: string;
  cause?: SdkType67;
  nextRetryAt?: SdkType7;
  completedAt?: SdkType7;
  errorCode?: SdkType7;
};

type SdkType288 = { spaceId: string; fileId: string; childFileId: string };

type SdkType289 = { role?: SdkType67 };

type SdkType287 = SdkType288 & SdkType289;

type SdkType290 = {
  id: string;
  spaceId: string;
  parentFileId: string;
  childFileId: string;
  creatorId: string;
  createdAt: string;
  role?: SdkType7;
};

type SdkType292 = { spaceId: string; fileId: string };

type SdkType293 = { _startIndex?: SdkType12; _maxResults?: SdkType12 };

type SdkType291 = SdkType292 & SdkType293;

type SdkType296 = {
  id: string;
  spaceId: string;
  parentFileId: string;
  childFileId: string;
  creatorId: string;
  createdAt: string;
  role?: SdkType7;
};

type SdkType295 = SdkType296[];

type SdkType294 = { count: number; rows: SdkType295 };

type SdkType298 = { spaceId: string; fileId: string; attachmentId: string };

type SdkType299 = {};

type SdkType297 = SdkType298 & SdkType299;

type SdkType300 = { removed: boolean };

type SdkType302 = { spaceId: string };

type SdkType303 = {
  _startIndex?: SdkType12;
  _maxResults?: SdkType12;
  targetId?: SdkType67;
};

type SdkType301 = SdkType302 & SdkType303;

type SdkType306 = {
  id: string;
  spaceId: string;
  userId: string;
  action: string;
  targetType: string;
  targetId: string;
  requestId: string;
  outcome: string;
  createdAt: string;
  onBehalfOf?: SdkType7;
  operationId?: SdkType7;
  reason?: SdkType7;
  extra?: SdkType56;
};

type SdkType305 = SdkType306[];

type SdkType304 = { count: number; rows: SdkType305 };

type SdkType308 =
  | undefined
  | "Worker"
  | "Browser"
  | "WechatH5"
  | "Partner"
  | "None";

type SdkType307 = {
  deviceId?: SdkType67;
  deviceType?: SdkType308;
  referrerUserId?: SdkType67;
};

type SdkType310 =
  | undefined
  | null
  | "Worker"
  | "Browser"
  | "WechatH5"
  | "Partner"
  | "None";

type SdkType311 = undefined | null | "Generation";

type SdkType309 = {
  token: string;
  deviceId?: SdkType7;
  deviceType?: SdkType310;
  userId: string;
  wechatOpenId?: SdkType7;
  expiredAt: string;
  scope?: SdkType311;
  itemId?: SdkType7;
  onlineIp: string;
  partnerId?: SdkType7;
};

type SdkType312 = {
  name?: SdkType7;
  account?: SdkType7;
  code: string;
  deviceId?: SdkType67;
  deviceType?: SdkType308;
  referrerUserId?: SdkType67;
};

type SdkType313 = {
  user: SdkType65;
  partner: null;
  token: string;
  deviceId?: SdkType7;
  deviceType?: SdkType310;
  userId: string;
  wechatOpenId?: SdkType7;
  expiredAt: string;
  scope?: SdkType311;
  itemId?: SdkType7;
  onlineIp: string;
  partnerId?: SdkType7;
};

type SdkType315 = "OfficialAccount" | "MApp";

type SdkType316 = "auth" | "sub_auth";

type SdkType314 = {
  type: SdkType315;
  code: string;
  code_type: SdkType316;
  deviceId?: SdkType67;
  deviceType?: SdkType308;
  referrerUserId?: SdkType67;
  verifier?: SdkType67;
};

type SdkType318 = { uid: string; verifier: string };

type SdkType319 = { deviceType?: SdkType308 };

type SdkType317 = SdkType318 & SdkType319;

type SdkType321 = "pending" | "success" | "expired";

type SdkType320 = { status: SdkType321; code: string };

type SdkType323 = {
  user: SdkType65;
  partner: null;
  token: string;
  deviceId?: SdkType7;
  deviceType?: SdkType310;
  userId: string;
  wechatOpenId?: SdkType7;
  expiredAt: string;
  scope?: SdkType311;
  itemId?: SdkType7;
  onlineIp: string;
  partnerId?: SdkType7;
};

type SdkType324 = {
  expiredAt: string;
  user: SdkType41;
  credentialType: string;
  scope: string;
};

type SdkType322 = SdkType65 | SdkType323 | SdkType324;

type SdkType325 = {
  spaceId: string;
  key: string;
  action: string;
  reason: string;
  units?: SdkType67;
  expiresAt?: SdkType67;
  transactionId?: SdkType67;
  reservationId?: SdkType67;
  bytes?: SdkType67;
  occurredAt?: SdkType67;
};

type SdkType328 = undefined | 2;

type SdkType330 = "Free" | "Basic" | "Pro" | "Max" | "Team" | "Founder";

type SdkType331 = "simple" | "vector";

type SdkType332 = "text" | "ocr" | "asr" | "multimodal";

type SdkType334 = { monthly: number; annual: number };

type SdkType333 = { CNY: SdkType334; USD: SdkType334 };

type SdkType329 = {
  id: SdkType330;
  isPublic: boolean;
  isSelfServe: boolean;
  isAdminAssignable: boolean;
  storageGB: number;
  egressGB: number;
  monthlyUnits: string;
  pages: number;
  uploadMB: number;
  mediaUploadBytes?: SdkType12;
  members: number;
  sharePages: SdkType79;
  albumSubscriptions: SdkType79;
  search: SdkType331;
  indexing: SdkType332;
  prices: SdkType333;
};

type SdkType337 = "prepaid" | "recurring" | "special";

type SdkType341 = undefined | "monthly" | "annual";

type SdkType342 = "CNY" | "USD";

type SdkType340 = {
  interval?: SdkType341;
  start: string;
  end: string;
  valueMinor: string;
  currency: SdkType342;
};

type SdkType339 = SdkType340[];

type SdkType338 = undefined | SdkType339;

type SdkType343 = undefined | SdkType329;

type SdkType344 = "monthly" | "annual";

type SdkType345 =
  | undefined
  | "Free"
  | "Basic"
  | "Pro"
  | "Max"
  | "Team"
  | "Founder";

type SdkType346 = undefined | "monthly" | "annual";

type SdkType336 = {
  billingMode: SdkType337;
  id: string;
  paidPeriods?: SdkType338;
  grantCycle?: SdkType67;
  catalogVersion?: SdkType67;
  planSnapshot?: SdkType343;
  priceMinor?: SdkType67;
  plan: SdkType330;
  interval: SdkType344;
  currency: SdkType86;
  start: string;
  end: string;
  cancel: boolean;
  nextPlan?: SdkType345;
  nextInterval?: SdkType346;
};

type SdkType335 = null | SdkType336;

type SdkType347 = { start: string; end: string };

type SdkType327 = {
  metering_version: SdkType328;
  metering_changed_at: SdkType67;
  egress_pending_bytes: string;
  egress_excess_bytes: string;
  billing_suspended: boolean;
  egress_frozen_units: string;
  storage_excess_bytes: string;
  storage_write_restricted: boolean;
  plan: SdkType329;
  subscription: SdkType335;
  period: SdkType347;
  available_units: string;
  frozen_units: string;
  balance_units: string;
  balance: string;
  storage_bytes: string;
  storage_debt_units: string;
  storage_grace_ends: SdkType30;
  egress_used_bytes: string;
  egress_remainder_bytes: string;
};

type SdkType348 = {
  consistent: boolean;
  wallet_units: string;
  lot_units: string;
};

type SdkType326 = SdkType327 | SdkType348;

type SdkType350 = undefined | "stripe" | "alipay" | "wechat";

type SdkType349 = {
  spaceId: string;
  key: string;
  action: string;
  plan?: SdkType345;
  provider?: SdkType350;
  interval?: SdkType346;
};

type SdkType353 = "monthly" | "annual";

type SdkType354 = "stripe" | "alipay" | "wechat";

type SdkType352 = {
  expires_at: string;
  plan: SdkType330;
  interval: SdkType353;
  provider: SdkType354;
  currency: SdkType342;
  price_minor: string;
  remaining_value_minor: string;
  amount_minor: string;
  extension_minor: string;
  extension_ms: number;
  estimated_end: string;
  credit_units: string;
  quoted_at: string;
  id: string;
  workspaceId: string;
  contractId: string;
  fromPlan: SdkType330;
  fromStart: string;
  fromEnd: string;
};

type SdkType351 = SdkType327 | SdkType352;

type SdkType355 = { spaceId: string };

type SdkType357 = undefined | "stripe" | "alipay" | "wechat";

type SdkType358 = undefined | "mobile" | "desktop";

type SdkType356 = {
  spaceId: string;
  key: string;
  kind: string;
  _debugger?: SdkType67;
  provider?: SdkType357;
  plan?: SdkType345;
  interval?: SdkType346;
  client?: SdkType358;
  orderId?: SdkType67;
  quoteId?: SdkType67;
  rechargeCredits?: SdkType12;
};

type SdkType360 = {
  id: string;
  status: "paid";
  amount_minor: string;
  currency: string;
  payment_qr_url?: undefined;
  payment_frame_url?: undefined;
  payment_url?: undefined;
};

type SdkType361 = {
  id: string;
  status: "expired";
  amount_minor: string;
  currency: string;
  payment_qr_url?: undefined;
  payment_frame_url?: undefined;
  payment_url?: undefined;
};

type SdkType362 = {
  id: string;
  payment_qr_url: string;
  amount_minor: string;
  currency: string;
  status?: undefined;
  payment_frame_url?: undefined;
  payment_url?: undefined;
};

type SdkType363 = {
  id: string;
  payment_frame_url: string;
  payment_url: string;
  amount_minor: string;
  currency: string;
  status?: undefined;
  payment_qr_url?: undefined;
};

type SdkType364 = {
  id: string;
  payment_url: SdkType30;
  amount_minor: string;
  currency: string;
  status?: undefined;
  payment_qr_url?: undefined;
  payment_frame_url?: undefined;
};

type SdkType359 =
  | SdkType360
  | SdkType361
  | SdkType362
  | SdkType363
  | SdkType364;

type SdkType365 = { spaceId: string };

type SdkType368 = SdkType176[];

type SdkType367 = {
  currency: SdkType86;
  providers: SdkType368;
  recharge: boolean;
};

type SdkType370 = {
  id: string;
  source: string;
  granted: string;
  remaining: string;
  expires: string;
  starts?: SdkType67;
  created: string;
};

type SdkType369 = SdkType370[];

type SdkType366 = {
  payment: SdkType367;
  lots: SdkType369;
  metering_version: SdkType328;
  metering_changed_at: SdkType67;
  egress_pending_bytes: string;
  egress_excess_bytes: string;
  billing_suspended: boolean;
  egress_frozen_units: string;
  storage_excess_bytes: string;
  storage_write_restricted: boolean;
  plan: SdkType329;
  subscription: SdkType335;
  period: SdkType347;
  available_units: string;
  frozen_units: string;
  balance_units: string;
  balance: string;
  storage_bytes: string;
  storage_debt_units: string;
  storage_grace_ends: SdkType30;
  egress_used_bytes: string;
  egress_remainder_bytes: string;
};

type SdkType371 = {
  spaceId: string;
  orderId?: SdkType67;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType377 = {
  bytes?: SdkType67;
  period?: SdkType67;
  start?: SdkType67;
  end?: SdkType67;
  reason?: SdkType67;
};

type SdkType376 = undefined | SdkType377;

type SdkType375 = {
  units: SdkType67;
  sourceRef: SdkType67;
  status: SdkType67;
  amount_minor: SdkType67;
  currency: SdkType67;
  metadata: SdkType376;
};

type SdkType374 = {
  id: string;
  kind: string;
  createdAt: string;
  payload: SdkType375;
};

type SdkType373 = SdkType374[];

type SdkType372 = { count: number; rows: SdkType373 };

type SdkType378 = { spaceId: string };

type SdkType379 = {
  verified: boolean;
  workspaceId: SdkType30;
  claimed: boolean;
  next_claim_at: string;
  reward_units: "1000";
};

type SdkType381 = { spaceId: string };

type SdkType383 = undefined | "share" | "album" | "workspace";

type SdkType384 = undefined | "read" | "download";

type SdkType382 = {
  fileId?: SdkType67;
  from?: SdkType67;
  to?: SdkType67;
  source?: SdkType383;
  action?: SdkType384;
  added?: SdkType6;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType380 = SdkType381 & SdkType382;

type SdkType387 = {
  id: string;
  at: string;
  name: string;
  source: string;
  entryId: string;
  action: string;
  fileId: string;
  revisionId: string;
  client: string;
  bytes: string;
  addedBytes: string;
  deduplicated: boolean;
};

type SdkType386 = SdkType387[];

type SdkType385 = {
  rows: SdkType386;
  hasMore: boolean;
  count: number;
  totalAddedBytes: string;
};

type SdkType388 = { sceneId: string; verifyParam: string };

type SdkType389 = { code: string };

type SdkType391 = { deviceCode: string };

type SdkType392 = {};

type SdkType390 = SdkType391 & SdkType392;

type SdkType394 =
  | "pending"
  | "expired"
  | "cancelled"
  | "approved"
  | "denied"
  | "redeemed";

type SdkType393 = { status: SdkType394 };

type SdkType396 = { clientName: string };

type SdkType398 = undefined | "token" | "apikey";

type SdkType397 = {
  redirectUri?: SdkType67;
  state?: SdkType67;
  mode?: SdkType398;
};

type SdkType395 = SdkType396 & SdkType397;

type SdkType399 = {
  deviceCode: string;
  userCode: string;
  verificationPath: string;
  expiresIn: number;
  interval: number;
};

type SdkType402 = "deny" | "approve";

type SdkType401 = { userCode: string; decision: SdkType402 };

type SdkType404 = undefined | "read" | "write";

type SdkType403 = {
  mode?: SdkType398;
  name?: SdkType67;
  scope?: SdkType404;
  expiredAt?: SdkType7;
};

type SdkType400 = SdkType401 & SdkType403;

type SdkType405 = { status: SdkType394; callbackUrl?: SdkType67 };

type SdkType407 = { userCode: string };

type SdkType408 = {};

type SdkType406 = SdkType407 & SdkType408;

type SdkType409 = {
  userCode: string;
  status: SdkType394;
  mode: SdkType30;
  clientName: string;
  expiredAt: string;
  sessionExpiredAt: string;
};

type SdkType411 = { deviceCode: string };

type SdkType412 = {};

type SdkType410 = SdkType411 & SdkType412;

type SdkType415 = "pending" | "expired" | "cancelled" | "denied";

type SdkType414 = { status: SdkType415 };

type SdkType416 = {
  status: "redeemed";
  mode: "token";
  credential: string;
  expiredAt: string;
  userId: string;
};

type SdkType417 = {
  status: "redeemed";
  mode: "apikey";
  credential: string;
  expiredAt: SdkType30;
  userId: string;
  keyId: string;
  scope: SdkType261;
};

type SdkType413 = SdkType414 | SdkType416 | SdkType417;

type SdkType420 = "pdf" | "htmlPackage" | "screenshots";

type SdkType419 = {
  target: SdkType420;
  spaceId: string;
  fileId: string;
  revisionId: string;
};

type SdkType424 = {};

type SdkType426 = undefined | 1280;

type SdkType425 = { resolution?: SdkType426 };

type SdkType423 = SdkType424 & SdkType425;

type SdkType422 = undefined | SdkType423;

type SdkType421 = { options?: SdkType422 };

type SdkType418 = SdkType419 & SdkType421;

type SdkType429 = undefined | 1280 | 720 | 1920 | 2560;

type SdkType428 = { resolution?: SdkType429 };

type SdkType430 =
  | "failed"
  | "succeeded"
  | "running"
  | "queued"
  | "cancelRequested"
  | "cancelled";

type SdkType431 = "unknown" | "remote" | "completed" | "dispatch" | "import";

type SdkType434 = null | SdkType57;

type SdkType435 = null | "single" | "zipPackage";

type SdkType433 = {
  artifactId: string;
  role: string;
  ordinal: number;
  locator: SdkType434;
  format: SdkType30;
  packaging: SdkType435;
  mediaType: string;
  itemId?: SdkType67;
};

type SdkType432 = SdkType433[];

type SdkType437 = { pages: number; kept: number };

type SdkType436 = undefined | null | SdkType437;

type SdkType427 = {
  operationId: string;
  revisionId: string;
  target: SdkType420;
  options: SdkType428;
  status: SdkType430;
  phase: SdkType431;
  retryCount: number;
  attemptCount: number;
  retryable: boolean;
  errorCode: SdkType30;
  outputs: SdkType432;
  truncated?: SdkType436;
};

type SdkType439 = {
  artifactId: string;
  operationId: string;
  spaceId: string;
  fileId: string;
  revisionId: string;
};

type SdkType440 = { itemId?: SdkType67; deliveryStatus?: SdkType6 };

type SdkType438 = SdkType439 & SdkType440;

type SdkType444 = undefined | "BILLING_SUSPENDED" | "EGRESS_CREDIT_EXHAUSTED";

type SdkType443 = { deliverable: boolean; code?: SdkType444 };

type SdkType442 = undefined | SdkType443;

type SdkType441 = {
  operationId: string;
  revisionId: string;
  artifactId: string;
  url: string;
  bytes: number;
  sha256: string;
  mediaType: string;
  deliveryStatus?: SdkType442;
};

type SdkType446 = {
  operationId: string;
  spaceId: string;
  fileId: string;
  revisionId: string;
};

type SdkType447 = {};

type SdkType445 = SdkType446 & SdkType447;

type SdkType449 = { spaceId: string; fileId: string; revisionId: string };

type SdkType450 = { previewResolution?: SdkType426 };

type SdkType448 = SdkType449 & SdkType450;

type SdkType452 = SdkType427[];

type SdkType456 = {
  artifactId: string;
  ordinal: number;
  url: string;
  bytes: number;
  sha256: string;
  mediaType: string;
  itemId?: SdkType67;
  deliveryStatus?: SdkType442;
};

type SdkType455 = SdkType456[];

type SdkType454 = {
  operationId: string;
  revisionId: string;
  pages: SdkType455;
};

type SdkType453 = undefined | SdkType454;

type SdkType451 = { items: SdkType452; preview?: SdkType453 };

type SdkType458 = {
  operationId: string;
  spaceId: string;
  fileId: string;
  revisionId: string;
};

type SdkType459 = { deliveryStatus?: SdkType6 };

type SdkType457 = SdkType458 & SdkType459;

type SdkType460 = { spaceId: string; operationId: string };

type SdkType461 = {
  errorCode?: SdkType67;
  sourceDeletionStatus?: SdkType67;
  fileId?: SdkType67;
  warning?: SdkType67;
  status: SdkType430;
};

type SdkType463 = { spaceId: string; id: string };

type SdkType464 = {};

type SdkType462 = SdkType463 & SdkType464;

type SdkType465 = { userId: string };

type SdkType467 =
  | "user"
  | "destroy"
  | "newMobile"
  | "oldMobile"
  | "newEmail"
  | "oldEmail"
  | "viewLink"
  | "transferTeam";

type SdkType466 = { type: SdkType467; expiredAt: string };

type SdkType468 = { email: string; userId: string };

type SdkType469 = { type: string };

type SdkType470 = { mobile: string; userId: string };

type SdkType471 = { type: string };

type SdkType472 = { userId: string };

type SdkType473 = { type: string };

type SdkType474 = { userId: string };

type SdkType475 = { type: string };

type SdkType476 = {
  mobile?: SdkType67;
  email?: SdkType67;
  deviceType?: SdkType308;
};

type SdkType477 = { type: string };

type SdkType479 = "oldMobile" | "oldEmail";

type SdkType478 = {
  mobile?: SdkType67;
  email?: SdkType67;
  code: string;
  type: SdkType479;
};

type SdkType480 = { type: string };

type SdkType485 = { type: "upload"; uploadId: string };

type SdkType486 = {};

type SdkType484 = SdkType485 & SdkType486;

type SdkType488 = { type: "revision"; sourceFileId: string };

type SdkType489 = { sourceRevisionId?: SdkType67 };

type SdkType487 = SdkType488 & SdkType489;

type SdkType491 = {
  type: "artifact";
  sourceFileId: string;
  sourceArtifactId: string;
};

type SdkType492 = { sourceRevisionId?: SdkType67; itemId?: SdkType67 };

type SdkType490 = SdkType491 & SdkType492;

type SdkType483 = SdkType484 | SdkType487 | SdkType490;

type SdkType482 = { source: SdkType483; spaceId: string; name: string };

type SdkType497 = { sourceFileId: string };

type SdkType499 =
  | undefined
  | "copy"
  | "import"
  | "extract"
  | "convert"
  | "compose"
  | "other"
  | "edit";

type SdkType498 = {
  sourceRevisionId?: SdkType67;
  sourceArtifactId?: SdkType67;
  itemId?: SdkType67;
  operation?: SdkType499;
};

type SdkType496 = SdkType497 & SdkType498;

type SdkType495 = SdkType496[];

type SdkType494 = undefined | SdkType495;

type SdkType500 = undefined | null | SdkType92;

type SdkType493 = {
  avatarFileId?: SdkType93;
  refs?: SdkType494;
  format?: SdkType67;
  folderId?: SdkType7;
  description?: SdkType7;
  ttlSeconds?: SdkType219;
  idempotencyKey?: SdkType67;
  extra?: SdkType500;
};

type SdkType481 = SdkType482 & SdkType493;

type SdkType503 =
  | "active"
  | "pending"
  | "deleting"
  | "deleted"
  | "archiving"
  | "archived";

type SdkType504 = undefined | SdkType57;

type SdkType505 = undefined | "auto" | "manual";

type SdkType502 = {
  id: string;
  spaceId: string;
  name: string;
  status: SdkType503;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  defaultEntrypoint?: SdkType12;
  folderId?: SdkType7;
  description?: SdkType7;
  format?: SdkType7;
  currentRevisionId?: SdkType7;
  ttlSeconds?: SdkType219;
  activatedAt?: SdkType7;
  expiredAt?: SdkType7;
  source?: SdkType504;
  extra?: SdkType56;
  avatar?: SdkType7;
  avatarMode?: SdkType505;
};

type SdkType506 = { operationId: string; status: string };

type SdkType501 = SdkType502 | SdkType506;

type SdkType508 = { spaceId: string; fileId: string };

type SdkType509 = {};

type SdkType507 = SdkType508 & SdkType509;

type SdkType510 = {
  fileId: string;
  revisionId: string;
  url: string;
  bytes: number;
  mediaType: string;
  sha256: string;
};

type SdkType512 = { spaceId: string; operationId: string };

type SdkType513 = {};

type SdkType511 = SdkType512 & SdkType513;

type SdkType515 = undefined | SdkType502;

type SdkType514 = {
  operationId: string;
  status: string;
  errorCode: SdkType30;
  file?: SdkType515;
};

type SdkType517 = { spaceId: string; fileId: string };

type SdkType518 = {};

type SdkType516 = SdkType517 & SdkType518;

type SdkType520 = null | "video" | "audio";

type SdkType519 = {
  status: SdkType503;
  mediaKind: SdkType520;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  id: string;
  spaceId: string;
  name: string;
  defaultEntrypoint?: SdkType12;
  description?: SdkType7;
  format?: SdkType7;
  currentRevisionId?: SdkType7;
  ttlSeconds?: SdkType219;
  activatedAt?: SdkType7;
  expiredAt?: SdkType7;
  source?: SdkType504;
  extra?: SdkType56;
  avatar?: SdkType7;
  avatarMode?: SdkType505;
  folderId?: SdkType7;
  bytes?: SdkType219;
  canEnableDeckPreview?: SdkType6;
  canDisableDeckPreview?: SdkType6;
  deckPreviewStatus?: SdkType67;
};

type SdkType522 = { spaceId: string; fileId: string; requestId: string };

type SdkType523 = { revisionId?: SdkType67; artifactId?: SdkType67 };

type SdkType521 = SdkType522 & SdkType523;

type SdkType524 = {
  downloadId: string;
  revisionId: string;
  url: string;
  expiresAt: string;
  filename?: SdkType67;
};

type SdkType526 = { spaceId: string };

type SdkType528 = undefined | "folder" | "space";

type SdkType529 = undefined | "createdAt" | "updatedAt" | "name";

type SdkType530 = undefined | "asc" | "desc";

type SdkType527 = {
  _startIndex?: SdkType12;
  _maxResults?: SdkType12;
  folderId?: SdkType7;
  scope?: SdkType528;
  name?: SdkType67;
  format?: SdkType67;
  sortBy?: SdkType529;
  sortDirection?: SdkType530;
  updatedAfter?: SdkType67;
  updatedBefore?: SdkType67;
  createdAfter?: SdkType67;
  createdBefore?: SdkType67;
};

type SdkType525 = SdkType526 & SdkType527;

type SdkType533 = {
  status: SdkType503;
  mediaKind: SdkType520;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  id: string;
  spaceId: string;
  name: string;
  defaultEntrypoint?: SdkType12;
  description?: SdkType7;
  bytes?: SdkType219;
  format?: SdkType7;
  canDisableDeckPreview?: SdkType6;
  canEnableDeckPreview?: SdkType6;
  deckPreviewStatus?: SdkType67;
  currentRevisionId?: SdkType7;
  ttlSeconds?: SdkType219;
  activatedAt?: SdkType7;
  expiredAt?: SdkType7;
  source?: SdkType504;
  extra?: SdkType56;
  avatar?: SdkType7;
  avatarMode?: SdkType505;
  folderId?: SdkType7;
};

type SdkType532 = SdkType533[];

type SdkType531 = { count: number; rows: SdkType532 };

type SdkType535 = {
  spaceId: string;
  fileId: string;
  expectedRowVersion: number;
};

type SdkType537 = undefined | true;

type SdkType536 = {
  zipPreviewDisabled?: SdkType537;
  avatarFileId?: SdkType93;
  name?: SdkType67;
  defaultEntrypoint?: SdkType12;
  description?: SdkType7;
  extra?: SdkType500;
};

type SdkType534 = SdkType535 & SdkType536;

type SdkType538 = {
  status: SdkType503;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  id: string;
  spaceId: string;
  name: string;
  defaultEntrypoint?: SdkType12;
  description?: SdkType7;
  format?: SdkType7;
  currentRevisionId?: SdkType7;
  ttlSeconds?: SdkType219;
  activatedAt?: SdkType7;
  expiredAt?: SdkType7;
  source?: SdkType504;
  extra?: SdkType56;
  avatar?: SdkType7;
  avatarMode?: SdkType505;
  folderId?: SdkType7;
};

type SdkType540 = {
  spaceId: string;
  fileId: string;
  expectedRowVersion: number;
  folderId: SdkType30;
};

type SdkType541 = {};

type SdkType539 = SdkType540 & SdkType541;

type SdkType542 = {
  id: string;
  spaceId: string;
  name: string;
  status: SdkType503;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  defaultEntrypoint?: SdkType12;
  folderId?: SdkType7;
  description?: SdkType7;
  format?: SdkType7;
  currentRevisionId?: SdkType7;
  ttlSeconds?: SdkType219;
  activatedAt?: SdkType7;
  expiredAt?: SdkType7;
  source?: SdkType504;
  extra?: SdkType56;
  avatar?: SdkType7;
  avatarMode?: SdkType505;
};

type SdkType544 = {
  spaceId: string;
  fileId: string;
  expectedRowVersion: number;
};

type SdkType545 = {};

type SdkType543 = SdkType544 & SdkType545;

type SdkType547 = "file" | "folder";

type SdkType546 = {
  id: string;
  spaceId: string;
  targetType: SdkType547;
  targetId: string;
  name: string;
  originalParentId: SdkType30;
  originalPath: string;
  trashedAt: string;
  rowVersion: number;
};

type SdkType549 = { spaceId: string; fileId: string; sourceFileId: string };

type SdkType550 = {
  sourceRevisionId?: SdkType67;
  targetRevisionId?: SdkType67;
  locator?: SdkType500;
};

type SdkType548 = SdkType549 & SdkType550;

type SdkType552 = "fork" | "quote";

type SdkType551 = {
  id: string;
  spaceId: string;
  type: SdkType552;
  sourceFileId: string;
  sourceStatus: string;
  targetFileId: string;
  creatorId: string;
  createdAt: string;
  sourceRevisionId?: SdkType7;
  targetRevisionId?: SdkType7;
  locator?: SdkType56;
};

type SdkType554 = { spaceId: string; fileId: string };

type SdkType555 = { _startIndex?: SdkType12; _maxResults?: SdkType12 };

type SdkType553 = SdkType554 & SdkType555;

type SdkType558 = {
  id: string;
  spaceId: string;
  type: "quote";
  sourceFileId: string;
  sourceStatus: string;
  targetFileId: string;
  creatorId: string;
  createdAt: string;
  sourceRevisionId?: SdkType7;
  targetRevisionId?: SdkType7;
  locator?: SdkType56;
};

type SdkType557 = SdkType558[];

type SdkType556 = { count: number; rows: SdkType557 };

type SdkType560 = { spaceId: string; fileId: string; linkId: string };

type SdkType561 = {};

type SdkType559 = SdkType560 & SdkType561;

type SdkType563 = { sourceFileId: string; spaceId: string; fileId: string };

type SdkType564 = {
  sourceRevisionId?: SdkType67;
  sourceArtifactId?: SdkType67;
  itemId?: SdkType67;
  operation?: SdkType499;
};

type SdkType562 = SdkType563 & SdkType564;

type SdkType566 = "available" | "unavailable";

type SdkType565 = {
  id: string;
  fileId: string;
  operation: string;
  availability: SdkType566;
  createdAt: string;
  sourceFileId?: SdkType7;
  sourceSpaceId?: SdkType7;
  sourceName?: SdkType7;
  sourceRevisionId?: SdkType7;
  sourceArtifactId?: SdkType7;
  sourceItemId?: SdkType7;
};

type SdkType568 = { spaceId: string; fileId: string };

type SdkType569 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType567 = SdkType568 & SdkType569;

type SdkType571 = SdkType565[];

type SdkType570 = { count: number; rows: SdkType571 };

type SdkType573 = { spaceId: string; fileId: string; refId: string };

type SdkType574 = {};

type SdkType572 = SdkType573 & SdkType574;

type SdkType575 = { removed: boolean };

type SdkType577 = { spaceId: string; name: string };

type SdkType578 = { parentId?: SdkType7; description?: SdkType7 };

type SdkType576 = SdkType577 & SdkType578;

type SdkType579 = {
  id: string;
  spaceId: string;
  name: string;
  status: string;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  color?: SdkType7;
  parentId?: SdkType7;
  description?: SdkType7;
};

type SdkType581 = { spaceId: string; folderId: string };

type SdkType582 = {};

type SdkType580 = SdkType581 & SdkType582;

type SdkType583 = {
  id: string;
  spaceId: string;
  name: string;
  status: string;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  color?: SdkType7;
  parentId?: SdkType7;
  description?: SdkType7;
};

type SdkType585 = { spaceId: string };

type SdkType586 = {
  _startIndex?: SdkType12;
  _maxResults?: SdkType12;
  name?: SdkType67;
  parentId?: SdkType7;
};

type SdkType584 = SdkType585 & SdkType586;

type SdkType589 = {
  id: string;
  spaceId: string;
  name: string;
  status: string;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  color?: SdkType7;
  parentId?: SdkType7;
  description?: SdkType7;
};

type SdkType588 = SdkType589[];

type SdkType587 = { count: number; rows: SdkType588 };

type SdkType591 = {
  spaceId: string;
  folderId: string;
  expectedRowVersion: number;
};

type SdkType592 = {
  name?: SdkType67;
  color?: SdkType7;
  description?: SdkType7;
};

type SdkType590 = SdkType591 & SdkType592;

type SdkType593 = {
  id: string;
  spaceId: string;
  name: string;
  status: string;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  color?: SdkType7;
  parentId?: SdkType7;
  description?: SdkType7;
};

type SdkType595 = {
  spaceId: string;
  folderId: string;
  expectedRowVersion: number;
  parentId: SdkType30;
};

type SdkType596 = {};

type SdkType594 = SdkType595 & SdkType596;

type SdkType597 = {
  id: string;
  spaceId: string;
  name: string;
  status: string;
  creatorId: string;
  rowVersion: number;
  createdAt: string;
  updatedAt: string;
  color?: SdkType7;
  parentId?: SdkType7;
  description?: SdkType7;
};

type SdkType598 = {
  spaceId: string;
  folderId: string;
  name: string;
  sourceRevision: string;
  keepSource: boolean;
  idempotencyKey: string;
};

type SdkType599 = { spaceId: string; folderId: string };

type SdkType601 = {
  eligible: boolean;
  entrypoints: SdkType66;
  canDelete: boolean;
  sourceRevision: string;
  fileCount: number;
  totalBytes: number;
  reason?: undefined;
};

type SdkType603 = never[];

type SdkType602 = {
  eligible: boolean;
  entrypoints: SdkType603;
  reason: string;
  canDelete?: undefined;
  sourceRevision?: undefined;
  fileCount?: undefined;
  totalBytes?: undefined;
};

type SdkType600 = SdkType601 | SdkType602;

type SdkType605 = {
  spaceId: string;
  folderId: string;
  expectedRowVersion: number;
};

type SdkType606 = { recursive?: SdkType6 };

type SdkType604 = SdkType605 & SdkType606;

type SdkType609 =
  | "en"
  | "zh"
  | "de"
  | "ja"
  | "ko"
  | "es"
  | "fr"
  | "it"
  | "nl"
  | "cs"
  | "da"
  | "el"
  | "fi"
  | "hu"
  | "pl"
  | "ro"
  | "ru"
  | "sv"
  | "th"
  | "tr"
  | "vi"
  | "zh-hant"
  | "ar"
  | "uk"
  | "pt-br"
  | "he";

type SdkType608 = {
  from: SdkType609;
  to: SdkType609;
  source: string;
  target: string;
  spaceId: string;
};

type SdkType610 = {};

type SdkType607 = SdkType608 & SdkType610;

type SdkType611 = {
  from: string;
  to: string;
  source: string;
  target: string;
  id: string;
};

type SdkType613 = { spaceId: string; id: string };

type SdkType614 = {};

type SdkType612 = SdkType613 & SdkType614;

type SdkType616 = { spaceId: string };

type SdkType617 = {};

type SdkType615 = SdkType616 & SdkType617;

type SdkType619 = SdkType611[];

type SdkType618 = { rows: SdkType619; pairs: number; terms: number };

type SdkType621 = {
  from: SdkType609;
  to: SdkType609;
  source: string;
  target: string;
  spaceId: string;
  id: string;
};

type SdkType622 = {};

type SdkType620 = SdkType621 & SdkType622;

type SdkType624 = { spaceId: string; id: string };

type SdkType625 = {};

type SdkType623 = SdkType624 & SdkType625;

type SdkType626 = { ok: boolean };

type SdkType628 = { spaceId: string; targetLang: SdkType609 };

type SdkType629 = {};

type SdkType627 = SdkType628 & SdkType629;

type SdkType630 = { sleepMS?: SdkType12 };

type SdkType633 = SdkType329[];

type SdkType634 = {
  unitsPerCredit: "100";
  signupUnits: "3000";
  signupDays: 30;
  rechargeMonths: 36;
  weeklyUnits: "1000";
  weeklyDays: 7;
  weekTimezone: "UTC";
  storageByteSecondsPerUnit: string;
  bytesPerGB: string;
  egressBytesPerCredit: string;
  searchAnswerUnits: "100";
};

type SdkType632 = { version: string; plans: SdkType633; policy: SdkType634 };

type SdkType636 =
  | undefined
  | "en"
  | "zh"
  | "zh-TW"
  | "de"
  | "ja"
  | "ko"
  | "es"
  | "fr"
  | "it"
  | "nl"
  | "pt";

type SdkType635 = {
  clientIp: string;
  uuid: SdkType67;
  lang: SdkType636;
  region: string;
};

type SdkType637 = { sleepMS?: SdkType12 };

type SdkType639 = {
  en?: SdkType67;
  zh?: SdkType67;
  "zh-TW"?: SdkType67;
  de?: SdkType67;
  ja?: SdkType67;
  ko?: SdkType67;
  es?: SdkType67;
  fr?: SdkType67;
  it?: SdkType67;
  nl?: SdkType67;
  pt?: SdkType67;
};

type SdkType638 = {
  logo: SdkType67;
  name: SdkType639;
  slogan: SdkType639;
  description: SdkType639;
  gtmId: SdkType67;
};

type SdkType641 = { key: SdkType67; accountURL: SdkType67 };

type SdkType640 = undefined | SdkType641;

type SdkType644 =
  | "subscription_month_starter_t1"
  | "subscription_month_starter_t2"
  | "subscription_month_pro_t1"
  | "subscription_month_pro_t2"
  | "subscription_month_pro_t3"
  | "subscription_year_starter_t1"
  | "subscription_year_starter_t2"
  | "subscription_year_pro_t1"
  | "subscription_year_pro_t2"
  | "subscription_year_pro_t3"
  | "credit_charge_10"
  | "credit_charge_30"
  | "credit_charge_100"
  | "credit_charge_300"
  | "credit_charge_1000";

type SdkType645 = "subscription" | "payment";

type SdkType647 = "day" | "month" | "year" | "week";

type SdkType646 = { type: SdkType647; value: number; inThisCycle?: SdkType6 };

type SdkType643 = {
  id: SdkType644;
  type: SdkType45;
  mode: SdkType645;
  name: string;
  nameEn: string;
  nameZh?: SdkType67;
  forbidBuy?: SdkType6;
  displayAmount: number;
  amount: number;
  firstDiscountAmount?: SdkType12;
  discountRatio?: SdkType12;
  discountAmount?: SdkType12;
  currency: SdkType39;
  credits: number;
  totalCredits: number;
  interval: SdkType646;
  maxUsersNum?: SdkType12;
  maxThemesNum?: SdkType12;
  maxMaterialTokenNum?: SdkType12;
  switchs: number;
};

type SdkType642 = {
  credit_charge_10: SdkType643;
  credit_charge_30: SdkType643;
  credit_charge_100: SdkType643;
  credit_charge_300: SdkType643;
  credit_charge_1000: SdkType643;
};

type SdkType648 =
  | "credit_charge_10"
  | "credit_charge_30"
  | "credit_charge_100"
  | "credit_charge_300"
  | "credit_charge_1000";

type SdkType651 = "team" | "individual";

type SdkType652 = "standard" | "premium" | "dedicated";

type SdkType650 = {
  switchs: number;
  maxMaterialTokenKNum: number;
  maxMaterialFileMB: number;
  maxUsersNum: number;
  spaceMember: SdkType651;
  maxDecksNum: number;
  maxFileMB: number;
  maxPagesPerDoc: number;
  maxGlossaryNum: number;
  maxGlossaryItemsNum: number;
  weeklyBonusCredits: number;
  supportLevel: SdkType652;
};

type SdkType649 = { Free: SdkType650; Team: SdkType650; Paid: SdkType650 };

type SdkType655 = SdkType66[];

type SdkType654 = {
  translation: SdkType655;
  page: SdkType655;
  order: SdkType655;
  generation: SdkType655;
  media: SdkType655;
};

type SdkType656 = {
  translation: SdkType66;
  page: SdkType66;
  order: SdkType66;
  generation: SdkType66;
  media: SdkType66;
};

type SdkType658 = "translation" | "page" | "order" | "generation" | "media";

type SdkType657 = SdkType658[];

type SdkType653 = {
  presetQuestions: SdkType654;
  stages: SdkType656;
  targetTypes: SdkType657;
  actions: SdkType66;
};

type SdkType660 =
  | "freeNewbie"
  | "weekly"
  | "caseApprovePass"
  | "invite"
  | "beInvite"
  | "normal";

type SdkType659 = {
  amount: number;
  interval: SdkType646;
  name: string;
  currency: SdkType39;
  totalCredits: number;
  discountAmount?: SdkType12;
  id: SdkType660;
};

type SdkType631 = {
  billingCatalog: SdkType632;
  name: string;
  startAt: string;
  now: string;
  profile: SdkType635;
  params: SdkType637;
  domain: string;
  joinDomain: string;
  apiRoot: string;
  brand: string;
  switches: number;
  meta: SdkType638;
  defaultLanguage: SdkType68;
  currency: SdkType67;
  clerk: SdkType640;
  paymentGoods: SdkType642;
  recommendGoodsId: SdkType648;
  spaceTypeLimit: SdkType649;
  spaceLimits: SdkType649;
  feedback: SdkType653;
  weeklyGiftPackage: SdkType659;
  freeNewbieGiftPackage: SdkType659;
  freeMonthlyGiftPackage: SdkType659;
};

type SdkType661 = { code: string };

type SdkType662 = { code: string };

type SdkType663 = { name: string; regionId: string };

type SdkType664 = {
  id: string;
  name: string;
  regionId: string;
  ownerId: string;
  type: SdkType45;
  status: SdkType53;
  createdAt: string;
};

type SdkType666 = "accept" | "reject";

type SdkType665 = { id: string; decision: SdkType666 };

type SdkType668 = { status: "rejected"; spaceId: string };

type SdkType669 = { status: "accepted"; spaceId: string };

type SdkType667 = SdkType668 | SdkType669;

type SdkType670 = { [key: string]: never };

type SdkType673 = {
  id: string;
  spaceId: string;
  spaceName: string;
  creatorName: string;
  role: string;
  createdAt: string;
  expiredAt: string;
};

type SdkType672 = SdkType673[];

type SdkType671 = { rows: SdkType672; count: number };

type SdkType674 = { [key: string]: never };

type SdkType677 = "activated" | "suspended" | "left" | "invited";

type SdkType676 = {
  planId: SdkType330;
  eventSequence: number;
  id: string;
  name: string;
  isGuest: boolean;
  type: SdkType45;
  cohort?: SdkType52;
  avatar?: SdkType7;
  ownerId: string;
  customerId?: SdkType7;
  status: SdkType53;
  userNum: number;
  boughtAt?: SdkType7;
  maxUsersNum: number;
  switchs: number;
  weeklyPackageReceivedAt?: SdkType7;
  freePackageReceivedAt?: SdkType7;
  inviteCode?: SdkType54;
  normalStorageMB: number;
  archiveStorageMB: number;
  regionId: string;
  storageProfile?: SdkType7;
  extra?: SdkType56;
  rowVersion: number;
  deletedAt?: SdkType7;
  createdAt: string;
  updatedAt: string;
  role: string;
  memberStatus: SdkType677;
};

type SdkType675 = SdkType676[];

type SdkType678 = { spaceId: string; goodsId: SdkType644 };

type SdkType679 = {
  id: string;
  amount: number;
  currency: string;
  status: SdkType36;
};

type SdkType681 =
  | "subscription_month_starter_t1"
  | "subscription_month_starter_t2"
  | "subscription_month_pro_t1"
  | "subscription_month_pro_t2"
  | "subscription_month_pro_t3"
  | "subscription_year_starter_t1"
  | "subscription_year_starter_t2"
  | "subscription_year_pro_t1"
  | "subscription_year_pro_t2"
  | "subscription_year_pro_t3";

type SdkType682 = "PAGE" | "WAP";

type SdkType683 = 0 | 1 | 2 | 3 | 4;

type SdkType680 = {
  _debugger?: SdkType67;
  goodsId: SdkType681;
  spaceId: string;
  tradeType: SdkType682;
  qrPayMode: SdkType683;
  qrcodeWidth?: SdkType12;
  generationId?: SdkType67;
  quitUrl: string;
  appId: string;
};

type SdkType684 = {
  id: string;
  amount: number;
  form?: SdkType67;
  currency: string;
};

type SdkType686 = "JSAPI" | "NATIVE" | "APP" | "MICROPAY" | "MWEB" | "FACEPAY";

type SdkType688 = { [key: string]: any };

type SdkType687 = undefined | SdkType688;

type SdkType685 = {
  _debugger?: SdkType67;
  goodsId: SdkType681;
  spaceId: string;
  tradeType: SdkType686;
  appid: string;
  openid?: SdkType67;
  sceneInfo?: SdkType687;
  generationId?: SdkType67;
};

type SdkType691 = {
  appId: string;
  timeStamp: string;
  nonceStr: string;
  package: string;
  signType: string;
  paySign: string;
};

type SdkType690 = undefined | SdkType691;

type SdkType689 = {
  id: string;
  amount: number;
  currency: string;
  h5Url?: SdkType67;
  jsapiSign?: SdkType690;
  codeUrl?: SdkType67;
};

type SdkType692 = { id: string };

type SdkType693 = { status: boolean };

type SdkType694 = { id: string };

type SdkType695 = {
  goods: any;
  user: SdkType65;
  id: string;
  spaceId: string;
  customerId?: SdkType7;
  subscriptionId?: SdkType7;
  goodsId: SdkType38;
  outTradeNo?: SdkType7;
  status: SdkType36;
  platform: SdkType37;
  platformData: string;
  amount: number;
  currency: SdkType39;
  credits: number;
  sparks: number;
  days: number;
  finishedAt?: SdkType7;
  closedAt?: SdkType7;
  refundedAt?: SdkType7;
  invoiceSubject?: SdkType7;
  generationId?: SdkType7;
  invoiced?: SdkType6;
  creatorId: string;
  createdAt: string;
  updatedAt: string;
};

type SdkType696 = {
  id: string;
  invoiceObject?: SdkType67;
  invoiced?: SdkType6;
};

type SdkType697 = { status: boolean };

type SdkType698 = { id: string; force: boolean };

type SdkType700 = { id: string; status: SdkType36 };

type SdkType699 = null | SdkType700;

type SdkType702 =
  | "WAIT_BUYER_PAY"
  | "TRADE_CLOSED"
  | "TRADE_SUCCESS"
  | "TRADE_FINISHED";

type SdkType701 = {
  gmt_create: string;
  charset: string;
  gmt_payment: string;
  notify_time: string;
  subject: string;
  buyer_id: string;
  body: string;
  invoice_amount: string;
  version: string;
  notify_id: string;
  fund_bill_list: string;
  notify_type: string;
  out_trade_no: string;
  total_amount: string;
  trade_status: SdkType702;
  trade_no: string;
  auth_app_id: string;
  receipt_amount: string;
  point_amount: string;
  buyer_pay_amount: string;
  app_id: string;
  sign_type: string;
  seller_id: string;
  buyer_logon_id?: SdkType67;
  seller_email?: SdkType67;
  gmt_refund?: SdkType67;
  gmt_close?: SdkType67;
  refund_fee?: SdkType67;
  out_biz_no?: SdkType67;
  passback_params?: SdkType67;
  voucher_detail_list?: SdkType67;
};

type SdkType703 = null | "success";

type SdkType705 = {
  original_type: "transaction";
  algorithm: "AEAD_AES_256_GCM";
  ciphertext: string;
  nonce: string;
  associated_data: string;
};

type SdkType704 = {
  id: string;
  create_time: string;
  event_type: "TRANSACTION.SUCCESS";
  summary: string;
  resource_type: "encrypt-resource";
  resource: SdkType705;
};

type SdkType707 = {
  spaceId: string;
  resourceType: SdkType3;
  resourceId: string;
};

type SdkType708 = {};

type SdkType706 = SdkType707 & SdkType708;

type SdkType710 = {
  read: boolean;
  create: boolean;
  write: boolean;
  manage: boolean;
};

type SdkType709 = {
  resourceType: SdkType3;
  resourceId: string;
  role: SdkType4;
  actions: SdkType710;
};

type SdkType712 = {};

type SdkType713 = { _startIndex?: SdkType12; _maxResults?: SdkType12 };

type SdkType711 = SdkType712 & SdkType713;

type SdkType716 = {
  id: string;
  code: string;
  name: string;
  status: string;
  capabilities: SdkType57;
};

type SdkType715 = SdkType716[];

type SdkType714 = { count: number; rows: SdkType715 };

type SdkType718 = {
  spaceId: string;
  fileId: string;
  uploadId: string;
  expectedCurrentRevisionId: SdkType30;
};

type SdkType719 = { changeSummary?: SdkType67; idempotencyKey?: SdkType67 };

type SdkType717 = SdkType718 & SdkType719;

type SdkType721 = "single" | "zipPackage";

type SdkType720 = {
  id: string;
  spaceId: string;
  fileId: string;
  revisionNumber: number;
  name: string;
  extension: string;
  detectedMediaType: string;
  format: string;
  packaging: SdkType721;
  creatorId: string;
  status: string;
  createdAt: string;
  documentMetadata?: SdkType56;
  declaredMediaType?: SdkType7;
  deckPreviewStatus?: SdkType67;
  changeSummary?: SdkType7;
  restoredFromRevisionId?: SdkType7;
};

type SdkType723 = { spaceId: string; fileId: string; revisionId: string };

type SdkType724 = {};

type SdkType722 = SdkType723 & SdkType724;

type SdkType725 = {
  fileId: string;
  revisionId: string;
  url: string;
  bytes: number;
  mediaType: string;
  sha256: string;
};

type SdkType727 = { spaceId: string; fileId: string; revisionId: string };

type SdkType728 = {};

type SdkType726 = SdkType727 & SdkType728;

type SdkType729 = {
  inheritedEntry?: SdkType67;
  spaceId: string;
  fileId: string;
  revisionId: string;
  idempotencyKey: string;
};

type SdkType731 = { spaceId: string; fileId: string };

type SdkType732 = {
  query?: SdkType67;
  fromDate?: SdkType67;
  toDate?: SdkType67;
  _startIndex?: SdkType12;
  _maxResults?: SdkType12;
};

type SdkType730 = SdkType731 & SdkType732;

type SdkType735 = {
  id: string;
  spaceId: string;
  fileId: string;
  revisionNumber: number;
  name: string;
  extension: string;
  detectedMediaType: string;
  format: string;
  packaging: SdkType721;
  creatorId: string;
  status: string;
  createdAt: string;
  documentMetadata?: SdkType56;
  declaredMediaType?: SdkType7;
  deckPreviewStatus?: SdkType67;
  downloadable?: SdkType6;
  sizeBytes?: SdkType219;
  changeSummary?: SdkType7;
  restoredFromRevisionId?: SdkType7;
};

type SdkType734 = SdkType735[];

type SdkType733 = { count: number; rows: SdkType734 };

type SdkType737 = { spaceId: string; fileId: string; revisionId: string };

type SdkType738 = { artifactId?: SdkType67 };

type SdkType736 = SdkType737 & SdkType738;

type SdkType740 = undefined | "browser" | "markdown";

type SdkType742 = string[];

type SdkType741 = undefined | SdkType742;

type SdkType739 = {
  status: string;
  reason?: SdkType67;
  processor?: SdkType740;
  url?: SdkType67;
  defaultEntrypoint?: SdkType12;
  entrypoints?: SdkType741;
  resourceRoot?: SdkType67;
  archiveBytes?: SdkType12;
  storageBytes?: SdkType12;
};

type SdkType744 = {
  spaceId: string;
  fileId: string;
  revisionId: string;
  expectedCurrentRevisionId: SdkType30;
};

type SdkType745 = {};

type SdkType743 = SdkType744 & SdkType745;

type SdkType746 = {
  id: string;
  spaceId: string;
  targetType: string;
  targetId: string;
  status: string;
  phase: string;
  attempts: number;
  createdAt: string;
  updatedAt: string;
  cause?: SdkType67;
  nextRetryAt?: SdkType7;
  completedAt?: SdkType7;
  errorCode?: SdkType7;
};

type SdkType748 = {
  spaceId: string;
  fileId: string;
  revisionId: string;
  expectedCurrentRevisionId: SdkType30;
};

type SdkType749 = { changeSummary?: SdkType67; idempotencyKey?: SdkType67 };

type SdkType747 = SdkType748 & SdkType749;

type SdkType750 = {
  id: string;
  spaceId: string;
  fileId: string;
  revisionNumber: number;
  name: string;
  extension: string;
  detectedMediaType: string;
  format: string;
  packaging: SdkType721;
  creatorId: string;
  status: string;
  createdAt: string;
  documentMetadata?: SdkType56;
  declaredMediaType?: SdkType7;
  changeSummary?: SdkType7;
  restoredFromRevisionId?: SdkType7;
};

type SdkType752 = { spaceId: string; fileId: string; revisionId: string };

type SdkType753 = {};

type SdkType751 = SdkType752 & SdkType753;

type SdkType756 = {
  id: string;
  nickname: string;
  content: string;
  resolved: boolean;
  createdAt: string;
  anchor?: SdkType56;
};

type SdkType755 = SdkType756[];

type SdkType754 = { rows: SdkType755 };

type SdkType758 = {
  spaceId: string;
  fileId: string;
  revisionId: string;
  id: string;
};

type SdkType759 = {};

type SdkType757 = SdkType758 & SdkType759;

type SdkType761 = {
  spaceId: string;
  fileId: string;
  revisionId: string;
  id: string;
  resolved: boolean;
};

type SdkType762 = {};

type SdkType760 = SdkType761 & SdkType762;

type SdkType764 = { spaceId: string; query: string; idempotencyKey: string };

type SdkType768 = { type: SdkType3 };

type SdkType769 = { folderId?: SdkType67; fileId?: SdkType67 };

type SdkType767 = SdkType768 & SdkType769;

type SdkType766 = undefined | SdkType767;

type SdkType770 = undefined | SdkType92;

type SdkType771 = undefined | "require_ready" | "allow_partial";

type SdkType772 = undefined | false | true | SdkType92;

type SdkType765 = {
  scope?: SdkType766;
  filters?: SdkType770;
  indexPolicy?: SdkType771;
  rewrite?: SdkType772;
  options?: SdkType770;
};

type SdkType763 = SdkType764 & SdkType765;

type SdkType774 = "answered" | "no_answer";

type SdkType776 = { value: string; hitIds: SdkType66 };

type SdkType775 = SdkType776[];

type SdkType777 = null | "medium" | "high" | "low";

type SdkType780 =
  | "text"
  | "video"
  | "audio"
  | "image"
  | "document"
  | "slides"
  | "sheet";

type SdkType783 = { start: number; end: number };

type SdkType782 = null | SdkType783;

type SdkType786 = number[];

type SdkType785 = SdkType786[];

type SdkType784 = null | SdkType785;

type SdkType787 = null | "page" | "image";

type SdkType789 = { kind: "shape"; name: string };

type SdkType790 = { kind: "element"; type: string; ordinal: number };

type SdkType791 = { kind: "cell"; table: number; row: number; col: number };

type SdkType788 = null | SdkType789 | SdkType790 | SdkType791;

type SdkType792 = null | SdkType66;

type SdkType793 = undefined | "doc1" | "doc2" | "character";

type SdkType795 = {
  ordinal: number;
  tStart: number;
  tEnd: number;
  title: SdkType30;
};

type SdkType794 = undefined | SdkType795;

type SdkType781 = {
  page: SdkType79;
  segmentKind: string;
  segmentId: number;
  objectId: SdkType30;
  span: SdkType782;
  tStart: SdkType79;
  tEnd: SdkType79;
  highlightBoxes: SdkType784;
  boxSpace: SdkType787;
  label: SdkType788;
  headingPath: SdkType792;
  textUnit: "unicode_codepoint";
  locatorVersion: string;
  level?: SdkType793;
  imagePage?: SdkType219;
  section?: SdkType794;
};

type SdkType799 =
  | "page_image"
  | "slide_image"
  | "figure"
  | "frame"
  | "prepared_image"
  | "thumbnail";

type SdkType798 = {
  kind: SdkType799;
  url: string;
  width?: SdkType12;
  height?: SdkType12;
};

type SdkType797 = null | SdkType798;

type SdkType801 = { kept: number; pages: number };

type SdkType800 = undefined | null | SdkType801;

type SdkType805 = "literal" | "term" | "semantic";

type SdkType804 = {
  start: number;
  end: number;
  term: string;
  kind: SdkType805;
};

type SdkType803 = SdkType804[];

type SdkType802 = undefined | SdkType803;

type SdkType807 = { sentences: number; spanS: number };

type SdkType806 = undefined | SdkType807;

type SdkType808 = undefined | null | SdkType66;

type SdkType812 = "section" | "frame" | "speech" | "screen";

type SdkType813 = SdkType812[];

type SdkType814 = "both" | "literal" | "semantic";

type SdkType811 = {
  tStart: number;
  tEnd: number;
  source: SdkType812;
  sources: SdkType813;
  match: SdkType814;
  segmentId: number;
  segmentKind: string;
  score: number;
  text: SdkType30;
};

type SdkType810 = SdkType811[];

type SdkType809 = undefined | SdkType810;

type SdkType796 = {
  snippet: SdkType30;
  matchedText: SdkType30;
  preview: SdkType797;
  previewCut?: SdkType800;
  text?: SdkType67;
  marks?: SdkType802;
  allWords?: SdkType806;
  tableHeader?: SdkType808;
  items?: SdkType809;
};

type SdkType818 = "vector" | "literal" | "lexical" | "fulltext" | "regex";

type SdkType817 = SdkType818[];

type SdkType822 = { modality: string; z: number };

type SdkType821 = { code: "semantic"; params: SdkType822 };

type SdkType824 = { modality: string; z: number };

type SdkType823 = { code: "semantic_soft"; params: SdkType824 };

type SdkType826 = { matched: number; total: number };

type SdkType825 = { code: "terms"; params: SdkType826 };

type SdkType828 = { [key: string]: never };

type SdkType827 = { code: "low_confidence"; params: SdkType828 };

type SdkType829 = { code: "page_has_picture"; params: SdkType828 };

type SdkType831 = { modality: string };

type SdkType830 = { code: "calibration_sparse"; params: SdkType831 };

type SdkType833 = { path: SdkType66 };

type SdkType832 = { code: "heading"; params: SdkType833 };

type SdkType835 = { kind: string };

type SdkType834 = { code: "category"; params: SdkType835 };

type SdkType837 = { kind: string; label: SdkType30 };

type SdkType836 = { code: "element_type_hint"; params: SdkType837 };

type SdkType820 =
  | SdkType821
  | SdkType823
  | SdkType825
  | SdkType827
  | SdkType829
  | SdkType830
  | SdkType832
  | SdkType834
  | SdkType836;

type SdkType819 = SdkType820[];

type SdkType816 = {
  rank: number;
  score: number;
  scoreType: string;
  z: SdkType79;
  coverage: SdkType79;
  matchedBy: SdkType817;
  weak: boolean;
  why: SdkType66;
  reasons: SdkType819;
  cosine?: SdkType219;
  hubShift?: SdkType12;
  rareCoverage?: SdkType12;
};

type SdkType815 = null | SdkType816;

type SdkType840 = { fileId: string; revisionId: string; title: string };

type SdkType839 = SdkType840[];

type SdkType838 = undefined | SdkType839;

type SdkType779 = {
  hitId: string;
  fileId: string;
  revisionId: string;
  kind: SdkType780;
  title: string;
  duplicateKey: string;
  location: SdkType781;
  evidence: SdkType796;
  ranking: SdkType815;
  sameContent?: SdkType838;
};

type SdkType778 = SdkType779[];

type SdkType842 = "partial" | "complete";

type SdkType843 = { [key: string]: number };

type SdkType841 = {
  completeness: SdkType842;
  eligibleFiles: number;
  searchedFiles: number;
  unavailable: SdkType843;
  excludedByUser: number;
  profiles: SdkType66;
  excludedBySwitch?: SdkType12;
  excludedByPlan?: SdkType12;
};

type SdkType845 =
  | "QUERY_BUDGET_EXCEEDED"
  | "INDEX_PARTIAL"
  | "PROFILE_DISABLED"
  | "CALIBRATION_SPARSE";

type SdkType844 = SdkType845[];

type SdkType846 = {
  searchMs: number;
  llmMs: SdkType79;
  model: SdkType30;
  llmError?: SdkType67;
};

type SdkType847 =
  | undefined
  | "NO_STRONG_HIT"
  | "EVIDENCE_EMPTY"
  | "INSUFFICIENT_EVIDENCE"
  | "NO_CITATION"
  | "LLM_ERROR";

type SdkType852 = SdkType780[];

type SdkType851 = undefined | SdkType852;

type SdkType853 = undefined | SdkType66;

type SdkType850 = {
  kinds?: SdkType851;
  createdAfter?: SdkType67;
  createdBefore?: SdkType67;
  createdBy?: SdkType853;
  excludeTerms?: SdkType853;
};

type SdkType857 = { createdAfter: string; createdBefore?: SdkType67 };

type SdkType858 = { start: number; end: number };

type SdkType856 = {
  field: "time_range";
  value: SdkType857;
  label: string;
  sourceSpan: SdkType858;
};

type SdkType859 = {
  field: "created_by";
  value: string;
  label: string;
  sourceSpan: SdkType858;
};

type SdkType860 = {
  field: "kinds";
  value: SdkType780;
  label: string;
  sourceSpan: SdkType858;
};

type SdkType861 = {
  field: "negations";
  value: string;
  label: string;
  sourceSpan: SdkType858;
};

type SdkType855 = SdkType856 | SdkType859 | SdkType860 | SdkType861;

type SdkType854 = SdkType855[];

type SdkType849 = {
  rewrittenQuery: string;
  filters: SdkType850;
  negations: SdkType66;
  chips: SdkType854;
  confidence: number;
};

type SdkType848 = undefined | SdkType849;

type SdkType866 = { code: "NO_MATCH_TERM"; terms: SdkType66 };

type SdkType867 = { code: "FILTERS_EXCLUDE_ALL" };

type SdkType868 = { code: "SCOPE_EMPTY" };

type SdkType869 = { code: "INDEX_PARTIAL"; pendingFiles: number };

type SdkType870 = { code: "VECTOR_NOT_USED" };

type SdkType871 = { code: "SEMANTIC_ONLY" };

type SdkType865 =
  | SdkType866
  | SdkType867
  | SdkType868
  | SdkType869
  | SdkType870
  | SdkType871;

type SdkType864 = SdkType865[];

type SdkType874 =
  | "drop_filter"
  | "widen_scope"
  | "switch_mode"
  | "drop_term"
  | "replace_term";

type SdkType875 = { [key: string]: unknown };

type SdkType876 = "search.answer" | "search.find" | "search.query";

type SdkType873 = {
  action: SdkType874;
  label: string;
  requestPatch: SdkType875;
  method: SdkType876;
  estimatedHits?: SdkType12;
};

type SdkType872 = SdkType873[];

type SdkType863 = { reasons: SdkType864; suggestions: SdkType872 };

type SdkType862 = undefined | SdkType863;

type SdkType773 = {
  requestId: string;
  status: SdkType774;
  answer: SdkType30;
  citations: SdkType66;
  conflicts: SdkType775;
  confidence: SdkType777;
  hits: SdkType778;
  coverage: SdkType841;
  warnings: SdkType844;
  diagnostics: SdkType846;
  chargedUnits: string;
  reason?: SdkType847;
  rewrite?: SdkType848;
  remediation?: SdkType862;
};

type SdkType878 = { spaceId: string };

type SdkType879 = {};

type SdkType877 = SdkType878 & SdkType879;

type SdkType881 = { min: 1; max: number };

type SdkType885 =
  | "text"
  | "video"
  | "audio"
  | "image"
  | "document"
  | "slides"
  | "sheet";

type SdkType884 = SdkType885[];

type SdkType883 = { values: SdkType884 };

type SdkType886 = { maxItems: 8; maxLength: 64 };

type SdkType882 = { kinds: SdkType883; excludeTerms: SdkType886 };

type SdkType891 = "literal" | "regex";

type SdkType890 = SdkType891[];

type SdkType889 = { values: SdkType890; default: SdkType891 };

type SdkType892 = { default: boolean };

type SdkType895 = "none" | "nfkc";

type SdkType894 = SdkType895[];

type SdkType893 = { values: SdkType894; default: SdkType895 };

type SdkType898 = "off" | "section";

type SdkType897 = SdkType898[];

type SdkType896 = { values: SdkType897; default: SdkType898 };

type SdkType899 = { min: number; max: number; default: number };

type SdkType900 = { min: number; max: number; default: number };

type SdkType888 = {
  mode: SdkType889;
  caseSensitive: SdkType892;
  normalization: SdkType893;
  allWords: SdkType896;
  allWordsSpanS: SdkType899;
  limit: SdkType900;
  available: false;
  reason: "searchDisabled";
};

type SdkType902 = { values: SdkType890; default: SdkType891 };

type SdkType903 = { default: boolean };

type SdkType904 = { values: SdkType894; default: SdkType895 };

type SdkType905 = { values: SdkType897; default: SdkType898 };

type SdkType906 = { min: number; max: number; default: number };

type SdkType907 = { min: number; max: number; default: number };

type SdkType901 = {
  mode: SdkType902;
  caseSensitive: SdkType903;
  normalization: SdkType904;
  allWords: SdkType905;
  allWordsSpanS: SdkType906;
  limit: SdkType907;
  available: true;
  reason?: undefined;
};

type SdkType887 = SdkType888 | SdkType901;

type SdkType912 = "require_ready" | "allow_partial";

type SdkType911 = SdkType912[];

type SdkType910 = { values: SdkType911; default: SdkType912 };

type SdkType914 = { min: number; max: number; default: number };

type SdkType915 = { default: boolean };

type SdkType916 = { default: boolean };

type SdkType917 = { default: boolean };

type SdkType920 = 2 | 10 | 1 | 100 | 0.5;

type SdkType919 = { min: SdkType71; max: SdkType920; default: number };

type SdkType921 = { min: SdkType71; max: SdkType920; default: number };

type SdkType922 = { min: SdkType71; max: SdkType920; default: number };

type SdkType923 = { min: SdkType71; max: SdkType920; default: number };

type SdkType924 = { min: SdkType71; max: SdkType920; default: number };

type SdkType925 = { min: SdkType71; max: SdkType920; default: number };

type SdkType926 = { min: SdkType71; max: SdkType920; default: number };

type SdkType927 = { min: SdkType71; max: SdkType920; default: number };

type SdkType918 = {
  meaning: SdkType919;
  words: SdkType921;
  lookupMeaning: SdkType922;
  lookupWords: SdkType923;
  coverageExponent: SdkType924;
  coverageGate: SdkType925;
  softGate: SdkType926;
  groupTie: SdkType927;
};

type SdkType929 = { default: boolean };

type SdkType930 = { min: number; max: number; default: number };

type SdkType931 = { min: number; max: number; default: number };

type SdkType928 = {
  enabled: SdkType929;
  pages: SdkType930;
  margin: SdkType931;
  timeoutMs: number;
  maxNewSentences: number;
};

type SdkType934 = "on" | "off" | "only";

type SdkType933 = SdkType934[];

type SdkType932 = { values: SdkType933; default: SdkType934 };

type SdkType935 = { min: number; max: number; default: number };

type SdkType938 = "single" | "byClass";

type SdkType937 = SdkType938[];

type SdkType936 = { values: SdkType937; default: SdkType938 };

type SdkType941 =
  | "ready"
  | "unknown"
  | "incomplete"
  | "no_references"
  | "fingerprint_mismatch"
  | "no_profile";

type SdkType940 = { version: string; state: SdkType941 };

type SdkType943 = "off" | "nearest";

type SdkType942 = SdkType943[];

type SdkType939 = {
  references: SdkType940;
  values: SdkType942;
  default: SdkType943;
};

type SdkType946 = "off" | "profile";

type SdkType945 = SdkType946[];

type SdkType944 = {
  profileValue: number;
  values: SdkType945;
  default: SdkType946;
};

type SdkType947 = { default: boolean };

type SdkType948 = { min: number; max: number; default: number };

type SdkType913 = {
  perFile: SdkType914;
  prefixLast: SdkType915;
  lexicalRescore: SdkType916;
  elementTypeHint: SdkType917;
  rescore: SdkType918;
  sentenceOrder: SdkType928;
  sectionVectors: SdkType932;
  momentWindowS: SdkType935;
  candidatePaths: SdkType936;
  hubCorrection: SdkType939;
  sigmaFloor: SdkType944;
  literalRecall: SdkType947;
  literalStrong: SdkType948;
};

type SdkType949 = { min: number; max: number; default: number };

type SdkType950 = { default: boolean };

type SdkType951 = "searchDisabled" | "noEmbedder";

type SdkType909 = {
  indexPolicy: SdkType910;
  options: SdkType913;
  limit: SdkType949;
  rewrite: SdkType950;
  available: false;
  reason: SdkType951;
};

type SdkType953 = { values: SdkType911; default: SdkType912 };

type SdkType955 = { min: number; max: number; default: number };

type SdkType956 = { default: boolean };

type SdkType957 = { default: boolean };

type SdkType958 = { default: boolean };

type SdkType960 = { min: SdkType71; max: SdkType920; default: number };

type SdkType961 = { min: SdkType71; max: SdkType920; default: number };

type SdkType962 = { min: SdkType71; max: SdkType920; default: number };

type SdkType963 = { min: SdkType71; max: SdkType920; default: number };

type SdkType964 = { min: SdkType71; max: SdkType920; default: number };

type SdkType965 = { min: SdkType71; max: SdkType920; default: number };

type SdkType966 = { min: SdkType71; max: SdkType920; default: number };

type SdkType967 = { min: SdkType71; max: SdkType920; default: number };

type SdkType959 = {
  meaning: SdkType960;
  words: SdkType961;
  lookupMeaning: SdkType962;
  lookupWords: SdkType963;
  coverageExponent: SdkType964;
  coverageGate: SdkType965;
  softGate: SdkType966;
  groupTie: SdkType967;
};

type SdkType969 = { default: boolean };

type SdkType970 = { min: number; max: number; default: number };

type SdkType971 = { min: number; max: number; default: number };

type SdkType968 = {
  enabled: SdkType969;
  pages: SdkType970;
  margin: SdkType971;
  timeoutMs: number;
  maxNewSentences: number;
};

type SdkType972 = { values: SdkType933; default: SdkType934 };

type SdkType973 = { min: number; max: number; default: number };

type SdkType974 = { values: SdkType937; default: SdkType938 };

type SdkType976 = { version: string; state: SdkType941 };

type SdkType975 = {
  references: SdkType976;
  values: SdkType942;
  default: SdkType943;
};

type SdkType977 = {
  profileValue: number;
  values: SdkType945;
  default: SdkType946;
};

type SdkType978 = { default: boolean };

type SdkType979 = { min: number; max: number; default: number };

type SdkType954 = {
  perFile: SdkType955;
  prefixLast: SdkType956;
  lexicalRescore: SdkType957;
  elementTypeHint: SdkType958;
  rescore: SdkType959;
  sentenceOrder: SdkType968;
  sectionVectors: SdkType972;
  momentWindowS: SdkType973;
  candidatePaths: SdkType974;
  hubCorrection: SdkType975;
  sigmaFloor: SdkType977;
  literalRecall: SdkType978;
  literalStrong: SdkType979;
};

type SdkType980 = { min: number; max: number; default: number };

type SdkType981 = { default: boolean };

type SdkType952 = {
  indexPolicy: SdkType953;
  options: SdkType954;
  limit: SdkType980;
  rewrite: SdkType981;
  available: true;
  reason?: undefined;
};

type SdkType908 = SdkType909 | SdkType952;

type SdkType984 = { values: SdkType911; default: SdkType912 };

type SdkType986 = { min: number; max: number; default: number };

type SdkType985 = { maxHits: SdkType986 };

type SdkType987 = { default: boolean };

type SdkType988 = "searchDisabled" | "noEmbedder" | "readOnlyKey" | "noModel";

type SdkType983 = {
  costUnits: "100";
  maxAttempts: number;
  indexPolicy: SdkType984;
  options: SdkType985;
  rewrite: SdkType987;
  available: false;
  reason: SdkType988;
};

type SdkType990 = { values: SdkType911; default: SdkType912 };

type SdkType992 = { min: number; max: number; default: number };

type SdkType991 = { maxHits: SdkType992 };

type SdkType993 = { default: boolean };

type SdkType989 = {
  costUnits: "100";
  maxAttempts: number;
  indexPolicy: SdkType990;
  options: SdkType991;
  rewrite: SdkType993;
  available: true;
  reason?: undefined;
};

type SdkType982 = SdkType983 | SdkType989;

type SdkType996 = { min: number; max: number; default: number };

type SdkType995 = { hits: SdkType996; available: false; reason: SdkType951 };

type SdkType998 = { min: number; max: number; default: number };

type SdkType997 = { hits: SdkType998; available: true; reason?: undefined };

type SdkType994 = SdkType995 | SdkType997;

type SdkType1000 = { min: number; max: number; default: number };

type SdkType1001 = { min: 0 };

type SdkType999 = { window: SdkType1000; around: SdkType1001 };

type SdkType1005 = "index" | "extract";

type SdkType1004 = { kind: SdkType1005; planAllowed: boolean };

type SdkType1003 = undefined | SdkType1004;

type SdkType1002 = {
  text?: SdkType1003;
  ocr?: SdkType1003;
  asr?: SdkType1003;
  fullText?: SdkType1003;
  semanticText?: SdkType1003;
  semanticImage?: SdkType1003;
  semanticAudio?: SdkType1003;
  semanticVideo?: SdkType1003;
};

type SdkType1006 = { maxDurationS: number };

type SdkType880 = {
  enabled: boolean;
  queryLength: SdkType881;
  filters: SdkType882;
  find: SdkType887;
  query: SdkType908;
  answer: SdkType982;
  evidence: SdkType994;
  segment: SdkType999;
  switches: SdkType1002;
  media: SdkType1006;
  canManageSettings: boolean;
  canViewLargest: boolean;
  canViewDeployment: boolean;
};

type SdkType1008 = { spaceId: string };

type SdkType1009 = { folderId?: SdkType67; fileId?: SdkType67 };

type SdkType1007 = SdkType1008 & SdkType1009;

type SdkType1011 = {};

type SdkType1012 = {};

type SdkType1010 = SdkType1011 & SdkType1012;

type SdkType1016 = null | string | number;

type SdkType1017 = "default" | "env" | "unset";

type SdkType1015 = {
  name: string;
  value: SdkType1016;
  source: SdkType1017;
  redundant: boolean;
};

type SdkType1014 = SdkType1015[];

type SdkType1013 = { settings: SdkType1014; unknown: SdkType66 };

type SdkType1022 = { segmentId: string; fileId: string };

type SdkType1023 = {};

type SdkType1021 = SdkType1022 & SdkType1023;

type SdkType1020 = SdkType1021[];

type SdkType1019 = { spaceId: string; query: string; hits: SdkType1020 };

type SdkType1024 = { sessionId?: SdkType67 };

type SdkType1018 = SdkType1019 & SdkType1024;

type SdkType1028 = "ready" | "pending" | "none";

type SdkType1030 = { start: number; end: number; score: number };

type SdkType1029 = null | SdkType1030;

type SdkType1032 = {
  from: number;
  to: number;
  text: string;
  marks: SdkType803;
};

type SdkType1031 = null | SdkType1032;

type SdkType1033 = null | SdkType781;

type SdkType1027 = {
  segmentId: number;
  fileId: string;
  status: SdkType1028;
  sentence: SdkType1029;
  window: SdkType1031;
  location: SdkType1033;
};

type SdkType1026 = SdkType1027[];

type SdkType1034 = { sentences: number; pending: number; tookMs: number };

type SdkType1025 = { results: SdkType1026; diagnostics: SdkType1034 };

type SdkType1036 = { spaceId: string; query: string };

type SdkType1038 = undefined | "literal" | "regex";

type SdkType1039 = undefined | "none" | "nfkc";

type SdkType1040 = undefined | "off" | "section";

type SdkType1037 = {
  scope?: SdkType766;
  mode?: SdkType1038;
  caseSensitive?: SdkType6;
  normalization?: SdkType1039;
  allWords?: SdkType1040;
  allWordsSpanS?: SdkType12;
  filters?: SdkType770;
  limit?: SdkType12;
  cursor?: SdkType7;
};

type SdkType1035 = SdkType1036 & SdkType1037;

type SdkType1044 = {
  meaning: number;
  words: number;
  lookupMeaning: number;
  lookupWords: number;
  coverageExponent: number;
  coverageGate: number;
  softGate: number;
  groupTie: number;
};

type SdkType1043 = undefined | SdkType1044;

type SdkType1046 = {
  pages: number;
  margin: number;
  ms: number;
  groups: number;
  scored: number;
  reordered: number;
  sentences: number;
  timedOut: boolean;
};

type SdkType1045 = undefined | SdkType1046;

type SdkType1051 = { rows: number; pooled: boolean };

type SdkType1050 = { [key: string]: SdkType1051 };

type SdkType1049 = undefined | SdkType1050;

type SdkType1052 = undefined | "not_measured";

type SdkType1048 = {
  rows: number;
  sparse: boolean;
  byModality?: SdkType1049;
  sigmaFloor?: SdkType12;
  sigmaFloorReason?: SdkType1052;
};

type SdkType1047 = undefined | SdkType1048;

type SdkType1057 = "file" | "image" | "media";

type SdkType1056 = {
  path: SdkType1057;
  rows: number;
  exact: boolean;
  taken: number;
  short?: SdkType537;
};

type SdkType1055 = SdkType1056[];

type SdkType1054 = { mode: "byClass"; exactRows: number; paths: SdkType1055 };

type SdkType1053 = undefined | SdkType1054;

type SdkType1059 = {
  mode: "nearest";
  version: string;
  base: number;
  computed: number;
  missingVectors?: SdkType12;
};

type SdkType1061 =
  | "incomplete"
  | "no_references"
  | "fingerprint_mismatch"
  | "read_failed"
  | "base_not_measured";

type SdkType1060 = {
  mode: "off";
  requested: "nearest";
  version: string;
  reason: SdkType1061;
};

type SdkType1058 = undefined | SdkType1059 | SdkType1060;

type SdkType1065 = { term: string; df: number };

type SdkType1064 = SdkType1065[];

type SdkType1063 = {
  k: number;
  total: number;
  terms: SdkType1064;
  taken: number;
  added: number;
  noVector: number;
  scanMs: number;
  vectorsMs: number;
};

type SdkType1062 = undefined | SdkType1063;

type SdkType1042 = {
  tookMs: number;
  warnings: SdkType844;
  embedMs?: SdkType12;
  scopeMs?: SdkType12;
  encodeMs?: SdkType12;
  calibMs?: SdkType12;
  pendingMs?: SdkType12;
  lexicalMs?: SdkType12;
  vectorMs?: SdkType12;
  fuseMs?: SdkType12;
  locateMs?: SdkType12;
  prefilterMs?: SdkType12;
  scanMs?: SdkType12;
  scanBytes?: SdkType12;
  candidates?: SdkType12;
  rescore?: SdkType1043;
  sentenceOrder?: SdkType1045;
  calibration?: SdkType1047;
  candidatePaths?: SdkType1053;
  hub?: SdkType1058;
  literal?: SdkType1062;
  remediationMs?: SdkType12;
};

type SdkType1066 = "search" | "find";

type SdkType1067 = {
  spaceId: string;
  fileId?: SdkType67;
  folderId?: SdkType67;
  type: SdkType3;
};

type SdkType1041 = {
  status: SdkType842;
  requestId: string;
  rewrite?: SdkType848;
  coverage: SdkType841;
  hits: SdkType778;
  diagnostics: SdkType1042;
  intent: SdkType1066;
  remediation?: SdkType862;
  requestedMode: string;
  executedModes: SdkType66;
  strongCount: SdkType79;
  nextCursor: SdkType30;
  scope: SdkType1067;
};

type SdkType1069 = { spaceId: string };

type SdkType1071 = undefined | "vector" | "parse" | "figure" | "total";

type SdkType1070 = { order?: SdkType1071; limit?: SdkType12 };

type SdkType1068 = SdkType1069 & SdkType1070;

type SdkType1074 = {
  fileId: string;
  name: SdkType30;
  parseBytes: number;
  vectorBytes: number;
  figureBytes: number;
  frameBytes: number;
  bytes: number;
  sharedWith: number;
};

type SdkType1073 = SdkType1074[];

type SdkType1072 = { rows: SdkType1073 };

type SdkType1076 = { spaceId: string; query: string };

type SdkType1077 = {
  scope?: SdkType766;
  filters?: SdkType770;
  indexPolicy?: SdkType771;
  options?: SdkType770;
  limit?: SdkType12;
  cursor?: SdkType7;
  sessionId?: SdkType67;
  rewrite?: SdkType772;
};

type SdkType1075 = SdkType1076 & SdkType1077;

type SdkType1079 = { spaceId: string; fileId: string };

type SdkType1080 = {};

type SdkType1078 = SdkType1079 & SdkType1080;

type SdkType1084 = "both" | "start" | "text" | "visual" | "fallback";

type SdkType1083 = {
  ordinal: number;
  tStart: number;
  tEnd: number;
  title: SdkType30;
  reason: SdkType1084;
  preview: SdkType797;
};

type SdkType1082 = SdkType1083[];

type SdkType1081 = {
  fileId: string;
  extractionId: number;
  version: SdkType30;
  sections: SdkType1082;
};

type SdkType1086 = { spaceId: string; segmentId: string; fileId: string };

type SdkType1087 = {
  query?: SdkType67;
  window?: SdkType12;
  around?: SdkType12;
  literal?: SdkType6;
  caseSensitive?: SdkType6;
  normalization?: SdkType1039;
  elementTypeHint?: SdkType6;
};

type SdkType1085 = SdkType1086 & SdkType1087;

type SdkType1088 = {
  segmentId: number;
  fileId: string;
  extractionId: number;
  page: SdkType79;
  segmentKind: string;
  from: number;
  to: number;
  totalCp: number;
  text: string;
  marks: SdkType803;
  location: SdkType781;
  preview: SdkType797;
  textStart: SdkType79;
  textEnd: SdkType79;
};

type SdkType1090 = { spaceId: string; fileId: string };

type SdkType1091 = {
  aroundS?: SdkType12;
  beforeS?: SdkType12;
  afterS?: SdkType12;
  cursor?: SdkType67;
};

type SdkType1089 = SdkType1090 & SdkType1091;

type SdkType1094 = {
  segmentId: number;
  text: string;
  tStart: number;
  tEnd: number;
  section: SdkType79;
};

type SdkType1093 = SdkType1094[];

type SdkType1092 = {
  fileId: string;
  extractionId: number;
  sentences: SdkType1093;
  before: SdkType30;
  after: SdkType30;
};

type SdkType1096 = { spaceId: string };

type SdkType1097 = {};

type SdkType1095 = SdkType1096 & SdkType1097;

type SdkType1099 = {
  disabled: number;
  ready: number;
  failed: number;
  pending: number;
  unavailable: number;
  building: number;
  blocked: number;
};

type SdkType1100 = {
  text: number;
  image: number;
  audio: number;
  video: number;
};

type SdkType1098 = {
  files: SdkType1099;
  bytes: number;
  parseBytes: number;
  vectorBytes: SdkType1100;
  figureBytes: number;
  frameBytes: number;
};

type SdkType1102 = { spaceId: string; fileId: string };

type SdkType1103 = {};

type SdkType1101 = SdkType1102 & SdkType1103;

type SdkType1105 =
  | "disabled"
  | "ready"
  | "failed"
  | "pending"
  | "unavailable"
  | "building"
  | "blocked";

type SdkType1106 = { text?: SdkType12; image?: SdkType12 };

type SdkType1109 =
  | "off"
  | "ready"
  | "failed"
  | "pending"
  | "unavailable"
  | "building"
  | "notApplicable";

type SdkType1110 = null | "seconds" | "vectors" | "lines" | "segments";

type SdkType1108 = {
  on: boolean;
  state: SdkType1109;
  count: SdkType79;
  unit: SdkType1110;
};

type SdkType1107 = {
  text: SdkType1108;
  ocr: SdkType1108;
  asr: SdkType1108;
  fullText: SdkType1108;
  semanticText: SdkType1108;
  semanticImage: SdkType1108;
  semanticAudio: SdkType1108;
  semanticVideo: SdkType1108;
};

type SdkType1113 = "ready" | "failed" | "pending" | "running" | "unavailable";

type SdkType1112 = {
  id: string;
  method: string;
  slaveMethods: SdkType66;
  status: SdkType1113;
  reason: SdkType30;
  segments: number;
  figures: number;
  pages: SdkType79;
  textCodePoints: SdkType79;
  producer: SdkType30;
  createdAt: string;
  extractedAt: SdkType30;
};

type SdkType1111 = null | SdkType1112;

type SdkType1115 =
  | null
  | "timeout"
  | "failed"
  | "unsupported"
  | "noNodeServes"
  | "nodeUnreachable"
  | "nodeMisconfigured"
  | "inputError"
  | "fingerprintMismatch"
  | "nodeBusy"
  | "nodeMemory"
  | "storageAway";

type SdkType1114 = {
  pending: number;
  failed: number;
  attempts: number;
  lastError: SdkType1115;
  nextRetryAt: SdkType30;
};

type SdkType1117 = { method: string; reason: "noNodeServes" };

type SdkType1116 = SdkType1117[];

type SdkType1120 = { profile: string; fingerprint: string };

type SdkType1119 = undefined | SdkType1120;

type SdkType1118 = { text?: SdkType1119; image?: SdkType1119 };

type SdkType1124 = { reason: string; segments: number };

type SdkType1123 = SdkType1124[];

type SdkType1122 = undefined | SdkType1123;

type SdkType1121 = { text?: SdkType1122; image?: SdkType1122 };

type SdkType1128 = { engine: string; version: SdkType30; images: number };

type SdkType1127 = SdkType1128[];

type SdkType1130 = { reason: string; images: number };

type SdkType1129 = SdkType1130[];

type SdkType1126 = {
  engines: SdkType1127;
  refused: SdkType1129;
  truncated: number;
};

type SdkType1125 = null | SdkType1126;

type SdkType1135 = "ready" | "failed" | "pending" | "unavailable" | "building";

type SdkType1134 = {
  state: SdkType1135;
  transcribedS: number;
  windows: number;
  reason: SdkType30;
  shrinks: number;
};

type SdkType1133 = null | SdkType1134;

type SdkType1136 = { audioS: number; pictureS: number };

type SdkType1132 = {
  durationS: SdkType79;
  speech: SdkType1133;
  damaged: SdkType1136;
};

type SdkType1131 = null | SdkType1132;

type SdkType1104 = {
  fileId: string;
  name: SdkType30;
  kind: SdkType30;
  currentRevisionId: SdkType30;
  indexedRevisionId: SdkType30;
  behind: boolean;
  state: SdkType1105;
  reason: SdkType30;
  segments: number;
  vectors: SdkType1106;
  bits: SdkType1107;
  extraction: SdkType1111;
  jobs: SdkType1114;
  waiting: SdkType1116;
  fingerprints: SdkType1118;
  vectorsRefused: SdkType1121;
  ocr: SdkType1125;
  media: SdkType1131;
  updatedAt: SdkType30;
};

type SdkType1138 = { spaceId: string };

type SdkType1139 = {
  folderId?: SdkType67;
  state?: SdkType67;
  limit?: SdkType12;
  cursor?: SdkType67;
};

type SdkType1137 = SdkType1138 & SdkType1139;

type SdkType1141 = SdkType1104[];

type SdkType1140 = { rows: SdkType1141; total: number; nextCursor: SdkType30 };

type SdkType1143 = { spaceId: string; fileId: string };

type SdkType1144 = {};

type SdkType1142 = SdkType1143 & SdkType1144;

type SdkType1145 = { fileId: string; queued: boolean };

type SdkType1147 = { spaceId: string };

type SdkType1148 = { fileId?: SdkType67 };

type SdkType1146 = SdkType1147 & SdkType1148;

type SdkType1151 =
  | "text"
  | "ocr"
  | "asr"
  | "fullText"
  | "semanticText"
  | "semanticImage"
  | "semanticAudio"
  | "semanticVideo";

type SdkType1150 = SdkType1151[];

type SdkType1152 = {
  text?: SdkType6;
  ocr?: SdkType6;
  asr?: SdkType6;
  fullText?: SdkType6;
  semanticText?: SdkType6;
  semanticImage?: SdkType6;
  semanticAudio?: SdkType6;
  semanticVideo?: SdkType6;
};

type SdkType1153 = null | SdkType1152;

type SdkType1156 = "file" | "default" | "space";

type SdkType1157 =
  | undefined
  | "off"
  | "unavailable"
  | "planNotAllowed"
  | "needsText";

type SdkType1155 = {
  available: boolean;
  on: boolean;
  source: SdkType1156;
  reason?: SdkType1157;
};

type SdkType1154 = { [key: string]: SdkType1155 };

type SdkType1149 = {
  spaceId: string;
  fileId: SdkType30;
  allowed: SdkType1150;
  space: SdkType1152;
  file: SdkType1153;
  bits: SdkType1154;
  effective: SdkType1152;
};

type SdkType1159 = { spaceId: string; switches: SdkType92 };

type SdkType1160 = { fileId?: SdkType67 };

type SdkType1158 = SdkType1159 & SdkType1160;

type SdkType1161 = {
  affectedFiles: number;
  spaceId: string;
  fileId: SdkType30;
  allowed: SdkType1150;
  space: SdkType1152;
  file: SdkType1153;
  bits: SdkType1154;
  effective: SdkType1152;
};

type SdkType1163 = { spaceId: string; id: string };

type SdkType1165 =
  | undefined
  | "unlock"
  | "download"
  | "page_open"
  | "document_open"
  | "content_access";

type SdkType1164 = {
  viewerId?: SdkType67;
  type?: SdkType1165;
  cursor?: SdkType67;
  limit?: SdkType12;
  from?: SdkType67;
  to?: SdkType67;
};

type SdkType1162 = SdkType1163 & SdkType1164;

type SdkType1168 = {
  id: string;
  viewerId: string;
  sessionId: SdkType30;
  type: string;
  source: string;
  data: SdkType57;
  occurredAt: string;
  ip?: SdkType7;
  ua?: SdkType7;
};

type SdkType1167 = SdkType1168[];

type SdkType1166 = { rows: SdkType1167; nextCursor: SdkType30 };

type SdkType1170 = { spaceId: string; title: string };

type SdkType1174 = {};

type SdkType1176 = undefined | "payment" | "legacy" | "global" | "quick";

type SdkType1177 = undefined | "paused" | "draft" | "live" | "offline";

type SdkType1175 = {
  kind?: SdkType1176;
  lifecycle?: SdkType1177;
  cover?: SdkType67;
  theme?: SdkType67;
  watermark?: SdkType221;
  watermarkText?: SdkType67;
  deliveryLevel?: SdkType12;
  visitorLimit?: SdkType219;
  private?: SdkType6;
};

type SdkType1173 = SdkType1174 & SdkType1175;

type SdkType1172 = undefined | SdkType1173;

type SdkType1180 = { fileId: string; hours: number };

type SdkType1181 = {};

type SdkType1179 = SdkType1180 & SdkType1181;

type SdkType1178 = undefined | SdkType1179;

type SdkType1171 = {
  avatarFileId?: SdkType93;
  presentation?: SdkType1172;
  review?: SdkType1178;
  idempotencyKey?: SdkType67;
  description?: SdkType67;
};

type SdkType1169 = SdkType1170 & SdkType1171;

type SdkType1183 = "itemized" | "collection";

type SdkType1184 = "disabled" | "active" | "deleted";

type SdkType1185 = {
  publicLevel: number;
  previewPercent?: SdkType12;
  previewPages?: SdkType12;
};

type SdkType1187 = {
  kind?: SdkType1176;
  lifecycle?: SdkType1177;
  cover?: SdkType67;
  theme?: SdkType67;
  watermark?: SdkType221;
  watermarkText?: SdkType67;
  deliveryLevel?: SdkType12;
  visitorLimit?: SdkType219;
  private?: SdkType6;
};

type SdkType1186 = undefined | SdkType1187;

type SdkType1182 = {
  id: string;
  spaceId: string;
  slug: string;
  publicUrl: SdkType30;
  title: string;
  description: string;
  mode: SdkType1183;
  epoch: number;
  rowVersion: number;
  status: SdkType1184;
  defaultPolicy: SdkType1185;
  collectionPolicy: SdkType1185;
  createdAt: string;
  updatedAt: string;
  avatar?: SdkType7;
  avatarMode?: SdkType505;
  presentation?: SdkType1186;
  documentCount?: SdkType12;
  expiresAt?: SdkType7;
};

type SdkType1190 = "document" | "section";

type SdkType1189 = {
  spaceId: string;
  id: string;
  rowVersion: number;
  type: SdkType1190;
};

type SdkType1194 = { publicLevel: number };

type SdkType1195 = { previewPercent?: SdkType12; previewPages?: SdkType12 };

type SdkType1193 = SdkType1194 & SdkType1195;

type SdkType1192 = undefined | SdkType1193;

type SdkType1191 = {
  fileId?: SdkType67;
  title?: SdkType67;
  policy?: SdkType1192;
};

type SdkType1188 = SdkType1189 & SdkType1191;

type SdkType1198 = null | SdkType1185;

type SdkType1197 = {
  id: string;
  sharePageId: string;
  type: SdkType1190;
  fileId: SdkType30;
  title: string;
  position: number;
  policy: SdkType1198;
};

type SdkType1196 = { item: SdkType1197; rowVersion: number };

type SdkType1200 = { spaceId: string; id: string };

type SdkType1201 = { offset?: SdkType12; fileIds?: SdkType67 };

type SdkType1199 = SdkType1200 & SdkType1201;

type SdkType1205 = undefined | "unlock" | "download" | "locked" | "unavailable";

type SdkType1204 = {
  id: string;
  title: string;
  fileId?: SdkType67;
  size?: SdkType12;
  state?: SdkType1205;
};

type SdkType1203 = SdkType1204[];

type SdkType1202 = { total: number; attachments: SdkType1203 };

type SdkType1207 = { spaceId: string; id: string };

type SdkType1208 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType1206 = SdkType1207 & SdkType1208;

type SdkType1211 = {
  id: string;
  action: string;
  userId: string;
  outcome: string;
  createdAt: string;
  extra: SdkType434;
};

type SdkType1210 = SdkType1211[];

type SdkType1209 = { count: number; rows: SdkType1210 };

type SdkType1213 = { spaceId: string; orderId: string; requestId: string };

type SdkType1215 = undefined | "CNY" | "USD";

type SdkType1214 = {
  amountMinor?: SdkType12;
  currency?: SdkType1215;
  reverseEntryId?: SdkType67;
};

type SdkType1212 = SdkType1213 & SdkType1214;

type SdkType1216 = {
  id: string;
  kind: string;
  amountMinor: number;
  currency: string;
};

type SdkType1219 = "page" | "item" | "collection" | "default_item";

type SdkType1220 = "payment" | "public" | "password" | "form" | "whitelist";

type SdkType1218 = {
  spaceId: string;
  id: string;
  rowVersion: number;
  scope: SdkType1219;
  enabled: boolean;
  method: SdkType1220;
};

type SdkType1226 = "in" | "eq";

type SdkType1229 = string | number | false | true;

type SdkType1228 = SdkType1229[];

type SdkType1227 = string | number | false | true | SdkType1228;

type SdkType1225 = {
  column: string;
  operator: SdkType1226;
  value: SdkType1227;
};

type SdkType1230 = {};

type SdkType1224 = SdkType1225 & SdkType1230;

type SdkType1223 = SdkType1224[];

type SdkType1222 = undefined | SdkType1223;

type SdkType1231 = undefined | "sms" | "none" | "email";

type SdkType1236 =
  | "number"
  | "text"
  | "email"
  | "select"
  | "phone"
  | "checkbox";

type SdkType1235 = {
  id: string;
  label: string;
  kind: SdkType1236;
  required: boolean;
};

type SdkType1239 = string[];

type SdkType1238 = undefined | SdkType1239;

type SdkType1237 = {
  options?: SdkType1238;
  minLength?: SdkType12;
  min?: SdkType12;
  max?: SdkType12;
  maxLength?: SdkType12;
};

type SdkType1234 = SdkType1235 & SdkType1237;

type SdkType1233 = SdkType1234[];

type SdkType1232 = undefined | SdkType1233;

type SdkType1221 = {
  itemId?: SdkType67;
  amountMinor?: SdkType12;
  currency?: SdkType1215;
  eligibility?: SdkType1222;
  whitelistId?: SdkType67;
  lookupColumn?: SdkType67;
  verification?: SdkType1231;
  consentText?: SdkType67;
  verificationField?: SdkType67;
  password?: SdkType67;
  unlockedLevel?: SdkType12;
  ttlSeconds?: SdkType219;
  fields?: SdkType1232;
};

type SdkType1217 = SdkType1218 & SdkType1221;

type SdkType1240 = { gateId: string; rowVersion: number };

type SdkType1242 = { spaceId: string; id: string };

type SdkType1243 = {};

type SdkType1241 = SdkType1242 & SdkType1243;

type SdkType1250 = string[];

type SdkType1249 = undefined | SdkType1250;

type SdkType1248 = {
  id: string;
  label: string;
  kind: SdkType1236;
  required: boolean;
  options?: SdkType1249;
  minLength?: SdkType12;
  min?: SdkType12;
  max?: SdkType12;
  maxLength?: SdkType12;
};

type SdkType1247 = SdkType1248[];

type SdkType1251 = "sms" | "none" | "email";

type SdkType1255 = SdkType1229[];

type SdkType1254 = string | number | false | true | SdkType1255;

type SdkType1253 = {
  column: string;
  operator: SdkType1226;
  value: SdkType1254;
};

type SdkType1252 = SdkType1253[];

type SdkType1246 = {
  id: string;
  scope: SdkType1219;
  itemId: SdkType30;
  method: SdkType1220;
  enabled: boolean;
  unlockedLevel: SdkType79;
  ttlSeconds: SdkType79;
  passwordConfigured: boolean;
  fields: SdkType1247;
  verification: SdkType1251;
  verificationField: SdkType30;
  consentText: SdkType30;
  whitelistId: SdkType30;
  lookupColumn: SdkType30;
  eligibility: SdkType1252;
  amountMinor: SdkType79;
  currency: SdkType30;
};

type SdkType1245 = SdkType1246[];

type SdkType1256 = SdkType1197[];

type SdkType1244 = {
  hasGates: boolean;
  gates: SdkType1245;
  page: SdkType1182;
  items: SdkType1256;
};

type SdkType1258 = { spaceId: string; currency: SdkType86 };

type SdkType1259 = {};

type SdkType1257 = SdkType1258 & SdkType1259;

type SdkType1262 = {
  id: string;
  orderId: SdkType30;
  kind: string;
  amountMinor: number;
  availableAt: string;
  createdAt: string;
};

type SdkType1261 = SdkType1262[];

type SdkType1264 = {
  id: string;
  status: string;
  amountMinor: number;
  paymentProof: SdkType30;
};

type SdkType1263 = SdkType1264[];

type SdkType1260 = {
  availableMinor: number;
  currency: string;
  ledger: SdkType1261;
  settlements: SdkType1263;
};

type SdkType1267 = "remove" | "up" | "down" | "add";

type SdkType1266 = {
  id: string;
  spaceId: string;
  rowVersion: number;
  action: SdkType1267;
};

type SdkType1270 = string[];

type SdkType1269 = undefined | SdkType1270;

type SdkType1268 = { attachmentId?: SdkType67; fileIds?: SdkType1269 };

type SdkType1265 = SdkType1266 & SdkType1268;

type SdkType1271 = { rowVersion: number };

type SdkType1273 = { spaceId: string; id: string };

type SdkType1274 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType1272 = SdkType1273 & SdkType1274;

type SdkType1277 = {
  id: string;
  viewerId: string;
  scope: string;
  itemId: SdkType30;
  level: SdkType79;
  expiresAt: SdkType30;
  revokedAt: SdkType30;
  sourceOrderId: SdkType30;
};

type SdkType1276 = SdkType1277[];

type SdkType1275 = { count: number; rows: SdkType1276 };

type SdkType1279 = { spaceId: string; id: string; mode: SdkType1183 };

type SdkType1280 = {};

type SdkType1278 = SdkType1279 & SdkType1280;

type SdkType1281 = {
  rowVersion: number;
  epoch: number;
  changesMode: boolean;
  affectedGrants: number;
  affectedPaidOrders: number;
};

type SdkType1283 = { spaceId: string; name: string; csv: string };

type SdkType1284 = {};

type SdkType1282 = SdkType1283 & SdkType1284;

type SdkType1286 = string[];

type SdkType1285 = { id: string; count: number; fields: SdkType1286 };

type SdkType1288 = { spaceId: string };

type SdkType1289 = {
  includeDeleted?: SdkType6;
  offset?: SdkType12;
  limit?: SdkType12;
};

type SdkType1287 = SdkType1288 & SdkType1289;

type SdkType1291 = SdkType1182[];

type SdkType1290 = { count: number; rows: SdkType1291 };

type SdkType1294 = "copy" | "remove" | "create" | "rename";

type SdkType1293 = { spaceId: string; action: SdkType1294 };

type SdkType1297 = string[];

type SdkType1296 = undefined | SdkType1297;

type SdkType1295 = {
  whitelistId?: SdkType67;
  rowVersion?: SdkType12;
  name?: SdkType67;
  contacts?: SdkType1296;
};

type SdkType1292 = SdkType1293 & SdkType1295;

type SdkType1298 = { id: string };

type SdkType1300 = { spaceId: string; id: string; rowVersion: number };

type SdkType1302 = undefined | "itemized" | "collection";

type SdkType1303 = undefined | "disabled" | "active";

type SdkType1301 = {
  avatarFileId?: SdkType93;
  presentation?: SdkType1172;
  title?: SdkType67;
  description?: SdkType67;
  mode?: SdkType1302;
  disableGates?: SdkType6;
  confirmModeChange?: SdkType6;
  status?: SdkType1303;
  defaultPolicy?: SdkType1192;
  collectionPolicy?: SdkType1192;
  expiresAt?: SdkType7;
};

type SdkType1299 = SdkType1300 & SdkType1301;

type SdkType1305 = {
  spaceId: string;
  id: string;
  itemId: string;
  rowVersion: number;
};

type SdkType1307 = undefined | null | SdkType1193;

type SdkType1306 = { title?: SdkType67; policy?: SdkType1307 };

type SdkType1304 = SdkType1305 & SdkType1306;

type SdkType1308 = { item: SdkType1197; rowVersion: number };

type SdkType1311 = "remove" | "update" | "add";

type SdkType1310 = {
  spaceId: string;
  whitelistId: string;
  rowVersion: number;
  action: SdkType1311;
};

type SdkType1314 = { [key: string]: string };

type SdkType1313 = undefined | SdkType1314;

type SdkType1312 = { rowId?: SdkType67; data?: SdkType1313 };

type SdkType1309 = SdkType1310 & SdkType1312;

type SdkType1315 = { rowVersion: number; rowId: string };

type SdkType1317 = { spaceId: string; id: string };

type SdkType1318 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType1316 = SdkType1317 & SdkType1318;

type SdkType1321 = {
  id: string;
  status: string;
  viewerId: string;
  scope: string;
  amountMinor: number;
  refundedMinor: number;
  currency: string;
};

type SdkType1320 = SdkType1321[];

type SdkType1319 = { count: number; rows: SdkType1320 };

type SdkType1323 = { spaceId: string; id: string };

type SdkType1324 = {};

type SdkType1322 = SdkType1323 & SdkType1324;

type SdkType1327 = { itemId: string; status: string; operationId: SdkType30 };

type SdkType1326 = SdkType1327[];

type SdkType1325 = { jobs: SdkType1326 };

type SdkType1330 = "page" | "item" | "collection" | "anonymous";

type SdkType1329 = { spaceId: string; id: string; state: SdkType1330 };

type SdkType1331 = { itemId?: SdkType67 };

type SdkType1328 = SdkType1329 & SdkType1331;

type SdkType1335 = number[];

type SdkType1336 = number[];

type SdkType1334 = {
  id: string;
  title: string;
  effectiveLevel: number;
  availableLevels: SdkType1335;
  deliverableLevels: SdkType1336;
  available: boolean;
};

type SdkType1333 = SdkType1334[];

type SdkType1332 = { pageAdmitted: boolean; items: SdkType1333 };

type SdkType1338 = {
  spaceId: string;
  orderId: string;
  requestId: string;
  amountMinor: number;
};

type SdkType1339 = {};

type SdkType1337 = SdkType1338 & SdkType1339;

type SdkType1340 = { id: string; status: string };

type SdkType1342 = { spaceId: string; id: string; rowVersion: number };

type SdkType1343 = {};

type SdkType1341 = SdkType1342 & SdkType1343;

type SdkType1345 = {
  spaceId: string;
  id: string;
  itemId: string;
  rowVersion: number;
};

type SdkType1346 = {};

type SdkType1344 = SdkType1345 & SdkType1346;

type SdkType1347 = { rowVersion: number };

type SdkType1349 = {
  spaceId: string;
  id: string;
  rowVersion: number;
  itemIds: SdkType1270;
};

type SdkType1350 = {};

type SdkType1348 = SdkType1349 & SdkType1350;

type SdkType1351 = { rowVersion: number };

type SdkType1353 = { spaceId: string; id: string; rowVersion: number };

type SdkType1354 = {};

type SdkType1352 = SdkType1353 & SdkType1354;

type SdkType1356 = { spaceId: string; id: string; grantId: string };

type SdkType1357 = {};

type SdkType1355 = SdkType1356 & SdkType1357;

type SdkType1358 = { revoked: boolean };

type SdkType1361 = "paid" | "reserve" | "cancel";

type SdkType1360 = { spaceId: string; action: SdkType1361; requestId: string };

type SdkType1362 = {
  currency?: SdkType1215;
  settlementId?: SdkType67;
  amountMinor?: SdkType12;
  paymentProof?: SdkType67;
};

type SdkType1359 = SdkType1360 & SdkType1362;

type SdkType1363 = { id: string; status: string; amountMinor: number };

type SdkType1365 = { spaceId: string; id: string };

type SdkType1366 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType1364 = SdkType1365 & SdkType1366;

type SdkType1369 = {
  id: string;
  viewerId: string;
  gateId: string;
  payload: SdkType57;
  verifiedAt: SdkType30;
  createdAt: string;
};

type SdkType1368 = SdkType1369[];

type SdkType1367 = { count: number; rows: SdkType1368 };

type SdkType1371 = { spaceId: string; id: string };

type SdkType1372 = { from?: SdkType67; to?: SdkType67 };

type SdkType1370 = SdkType1371 & SdkType1372;

type SdkType1373 = {
  pageViewCount: number;
  uniqueViewers: number;
  sessionCount: number;
  documentOpenCount: number;
  unlockSuccessCount: number;
  downloadAuthorizedCount: number;
};

type SdkType1375 = { spaceId: string; whitelistId: string };

type SdkType1376 = { offset?: SdkType12; limit?: SdkType12 };

type SdkType1374 = SdkType1375 & SdkType1376;

type SdkType1380 = { [key: string]: string };

type SdkType1379 = { id: string; data: SdkType1380 };

type SdkType1378 = SdkType1379[];

type SdkType1377 = { rowVersion: number; count: number; rows: SdkType1378 };

type SdkType1382 = { spaceId: string };

type SdkType1383 = { includeUsage?: SdkType6 };

type SdkType1381 = SdkType1382 & SdkType1383;

type SdkType1387 = string[];

type SdkType1390 = { id: string; title: string };

type SdkType1389 = SdkType1390[];

type SdkType1388 = undefined | SdkType1389;

type SdkType1386 = {
  id: string;
  name: string;
  fields: SdkType1387;
  rowVersion?: SdkType12;
  count?: SdkType12;
  references?: SdkType1388;
};

type SdkType1385 = SdkType1386[];

type SdkType1384 = { rows: SdkType1385 };

type SdkType1392 = { slug: string };

type SdkType1393 = { offset?: SdkType12 };

type SdkType1391 = SdkType1392 & SdkType1393;

type SdkType1395 = { slug: string; requestId: string; level: number };

type SdkType1397 =
  | undefined
  | "converted_pdf"
  | "document_view"
  | "html_package";

type SdkType1396 = {
  readingId?: SdkType67;
  attachmentId?: SdkType67;
  format?: SdkType1397;
};

type SdkType1394 = SdkType1395 & SdkType1396;

type SdkType1400 = {
  artifactId: SdkType30;
  page: SdkType79;
  url?: SdkType67;
  width?: SdkType12;
  height?: SdkType12;
};

type SdkType1399 = SdkType1400[];

type SdkType1403 = string[];

type SdkType1404 = string[];

type SdkType1406 = { path: string; url: string };

type SdkType1405 = SdkType1406[];

type SdkType1402 = {
  entrypoints: SdkType1403;
  paths: SdkType1404;
  members: SdkType1405;
  defaultEntrypoint?: SdkType12;
};

type SdkType1401 = undefined | SdkType1402;

type SdkType1398 = {
  deliveryId: string;
  level: number;
  expiresAt: string;
  resources: SdkType1399;
  filename?: SdkType67;
  deck?: SdkType1401;
};

type SdkType1408 = { slug: string; itemId: string; requestId: string };

type SdkType1409 = { describe?: SdkType6 };

type SdkType1407 = SdkType1408 & SdkType1409;

type SdkType1411 = number[];

type SdkType1412 = undefined | "text" | "video" | "audio" | "pdf" | "html";

type SdkType1416 = "document_view" | "html_package";

type SdkType1415 = {
  format: SdkType1416;
  kind: string;
  requiredLevel: 3;
  available: boolean;
  authorized: boolean;
};

type SdkType1414 = SdkType1415[];

type SdkType1413 = undefined | SdkType1414;

type SdkType1418 = number[];

type SdkType1417 = undefined | SdkType1418;

type SdkType1410 = {
  readingId: string;
  revisionId: string;
  availableLevels: SdkType1411;
  publicLevel: number;
  title: string;
  private?: SdkType6;
  effectiveLevel?: SdkType12;
  format?: SdkType67;
  filename?: SdkType67;
  watermark?: SdkType67;
  sizeBytes?: SdkType12;
  viewKind?: SdkType1412;
  readingCapabilities?: SdkType1413;
  screenshotLevels?: SdkType1417;
  readingLanguage?: SdkType67;
  readingKind?: SdkType67;
  hasHtmlPackage?: SdkType6;
};

type SdkType1420 = { slug: string };

type SdkType1421 = { itemId?: SdkType67 };

type SdkType1419 = SdkType1420 & SdkType1421;

type SdkType1428 = string[];

type SdkType1427 = undefined | SdkType1428;

type SdkType1426 = {
  id: string;
  label: string;
  kind: string;
  required: boolean;
  options?: SdkType1427;
  minLength?: SdkType12;
  maxLength?: SdkType12;
  min?: SdkType12;
  max?: SdkType12;
};

type SdkType1425 = SdkType1426[];

type SdkType1430 = SdkType176[];

type SdkType1429 = undefined | SdkType1430;

type SdkType1424 = {
  id: string;
  scope: string;
  method: string;
  fields: SdkType1425;
  unlockedLevel?: SdkType219;
  ttlSeconds?: SdkType219;
  consentText?: SdkType7;
  providers?: SdkType1429;
  amountMinor?: SdkType12;
  currency?: SdkType67;
};

type SdkType1423 = SdkType1424[];

type SdkType1422 = { gates: SdkType1423 };

type SdkType1432 = { slug: string };

type SdkType1433 = { itemId?: SdkType67 };

type SdkType1431 = SdkType1432 & SdkType1433;

type SdkType1435 = "open" | "page" | "payment" | "collection" | "independent";

type SdkType1437 = {
  id: string;
  type: SdkType1190;
  title: string;
  available: boolean;
  fileId?: SdkType67;
  format?: SdkType67;
  pages?: SdkType12;
  previewPages?: SdkType12;
  thumbnail?: SdkType67;
};

type SdkType1436 = SdkType1437[];

type SdkType1434 = {
  title: string;
  publicUrl: SdkType30;
  description: string;
  private: boolean;
  documentCount: number;
  access: SdkType1435;
  items: SdkType1436;
  cover?: SdkType67;
  avatar?: SdkType7;
  theme?: SdkType67;
  hasAttachments?: SdkType6;
  thumbnailExpiresAt?: SdkType12;
  expiresAt?: SdkType7;
};

type SdkType1439 = { slug: string; requestId: string };

type SdkType1440 = {};

type SdkType1438 = SdkType1439 & SdkType1440;

type SdkType1443 = {
  id: string;
  type: string;
  title: string;
  available: boolean;
  avatar?: SdkType7;
};

type SdkType1442 = SdkType1443[];

type SdkType1445 = {
  cover?: SdkType67;
  kind?: SdkType1176;
  lifecycle?: SdkType1177;
  theme?: SdkType67;
  watermark?: SdkType221;
  watermarkText?: SdkType67;
  deliveryLevel?: SdkType12;
  visitorLimit?: SdkType219;
  private?: SdkType6;
};

type SdkType1444 = undefined | SdkType1445;

type SdkType1441 = {
  id: string;
  title: string;
  publicUrl: SdkType30;
  description: string;
  mode: string;
  viewerId: string;
  pageLocked: boolean;
  items: SdkType1442;
  presentation?: SdkType1444;
  avatar?: SdkType7;
};

type SdkType1447 = { slug: string; orderId: string };

type SdkType1448 = {};

type SdkType1446 = SdkType1447 & SdkType1448;

type SdkType1449 = {
  id: string;
  status: string;
  amountMinor: number;
  currency: string;
  refundedMinor: number;
  checkoutUrl: SdkType30;
};

type SdkType1452 = "begin" | "verify";

type SdkType1451 = { slug: string; action: SdkType1452 };

type SdkType1453 = {
  orderId?: SdkType67;
  email?: SdkType67;
  challengeId?: SdkType67;
  code?: SdkType67;
};

type SdkType1450 = SdkType1451 & SdkType1453;

type SdkType1455 = "failed" | "pending" | "success";

type SdkType1454 = {
  status: SdkType1455;
  challengeId?: SdkType67;
  grantId?: SdkType67;
};

type SdkType1457 = {};

type SdkType1458 = {};

type SdkType1456 = SdkType1457 & SdkType1458;

type SdkType1459 = { viewerId: string };

type SdkType1461 = { slug: string; gateId: string; requestId: string };

type SdkType1462 = {
  _debugger?: SdkType67;
  itemId?: SdkType67;
  consent?: SdkType6;
  provider?: SdkType357;
  password?: SdkType67;
  fields?: SdkType770;
};

type SdkType1460 = SdkType1461 & SdkType1462;

type SdkType1464 =
  | "failed"
  | "success"
  | "pending_verification"
  | "pending_payment";

type SdkType1463 = {
  status: SdkType1464;
  grantId: SdkType30;
  orderId?: SdkType67;
  checkoutUrl?: SdkType67;
  challengeId?: SdkType67;
};

type SdkType1466 = { slug: string; challengeId: string; code: string };

type SdkType1467 = {};

type SdkType1465 = SdkType1466 & SdkType1467;

type SdkType1469 = "failed" | "success" | "pending_payment";

type SdkType1468 = {
  status: SdkType1469;
  grantId: SdkType30;
  orderId?: SdkType67;
  checkoutUrl?: SdkType67;
};

type SdkType1471 = "local" | "remote";

type SdkType1470 = { root: string; name: string; region: SdkType1471 };

type SdkType1474 =
  | "file.add"
  | "file.remove"
  | "home.index"
  | "deck.prepareZip"
  | "pdf.pick"
  | "pdf.join"
  | "pdf.compress"
  | "pdf.ocr"
  | "image.convert"
  | "audio.convert"
  | "video.convert"
  | "tools.renderDocs"
  | "tools.splitDocs"
  | "tools.mergeDocs"
  | "tools.compressDocs"
  | "tools.extractDocs"
  | "tools.pdfOcr"
  | "tools.pdfOcrAuto"
  | "tools.convertMedia"
  | "tools.compressMedia"
  | "tools.resizeMedia"
  | "tools.officeToHtml"
  | "tools.htmlToOffice"
  | "tools.renderWeb"
  | "tools.clipWeb"
  | "tools.convertDocs"
  | "tools.ocr"
  | "tools.asr"
  | "asr.transcribe"
  | "cert.read"
  | "cert.write"
  | "convertor.video2image"
  | "convertor.doc2pdf"
  | "convertor.html2png"
  | "convertor.html2pngAndDetect"
  | "convertor.html2pptx"
  | "convertor.keynote2html"
  | "convertor.keynote2image"
  | "convertor.keynote2pdf"
  | "convertor.markdown2png"
  | "convertor.office2html"
  | "convertor.pdf2image"
  | "convertor.pdfParse"
  | "convertor.ppt2html"
  | "convertor.ppt2image"
  | "convertor.ppt2pdf"
  | "convertor.ppt2pptx"
  | "convertor.ppt2video"
  | "convertor.pptElement2image"
  | "deploy.add"
  | "deploy.back"
  | "deploy.reload"
  | "deploy.stop"
  | "docx.getPageNum"
  | "docx.modify"
  | "docx.parseTextAndImage"
  | "embed.image"
  | "embed.query"
  | "embed.text"
  | "file.clone"
  | "file.completeUpload"
  | "file.compress"
  | "file.exists"
  | "file.meta"
  | "file.pushOss"
  | "file.syncByURL"
  | "file.uploadPart"
  | "html.buildPlayer"
  | "html.getByURL"
  | "html.getPageNum"
  | "html.modify"
  | "html.parse"
  | "image.calcBgAndPicAvgColor"
  | "image.convertWebp"
  | "image.isBright"
  | "image.merge"
  | "image.ocr"
  | "image.resize"
  | "image.size"
  | "image.zip"
  | "keynote.getPageNum"
  | "keynote.modify"
  | "keynote.parse"
  | "keynote.parseTextAndImage"
  | "lark.uploadImages"
  | "media.frames"
  | "media.probe"
  | "parse.convert"
  | "pdf.convertMD"
  | "pdf.getPageNum"
  | "pdf.getText"
  | "pdf.modify"
  | "pdf.parse"
  | "pdf.pdfParse"
  | "pdf.translate"
  | "pptx.embedFonts"
  | "pptx.findOrCreateIds"
  | "pptx.getAllElements"
  | "pptx.getContactIds"
  | "pptx.getDocSpecialProps"
  | "pptx.getFontInfo"
  | "pptx.getPageNum"
  | "pptx.getShapes"
  | "pptx.getTextShapes"
  | "pptx.getVersionIds"
  | "pptx.hiddenSlideShapes"
  | "pptx.join"
  | "pptx.joinAndGetSlideNum"
  | "pptx.makeTemplate"
  | "pptx.modify"
  | "pptx.modifyNotes"
  | "pptx.parse"
  | "pptx.pick"
  | "pptx.split"
  | "pptx.writeAntiTheft"
  | "pptx.writeContactIds"
  | "simplify.addTask"
  | "video.compress"
  | "xlsx.modify"
  | "xlsx.parseTextAndImage";

type SdkType1473 = SdkType1474[];

type SdkType1472 = {
  secret: string;
  root: string;
  id: string;
  scope: SdkType1473;
  status: SdkType53;
  createdAt: string;
  updatedAt: string;
  name: string;
  creatorId: string;
  region: SdkType1471;
  bindIps?: SdkType67;
  tag: string;
  version: string;
  failed: number;
  running: number;
  now: string;
  os: string;
  bootAt: string;
  cpuFree: number;
  memoryFree: number;
  diskFree: number;
  startAt: string;
  success: number;
};

type SdkType1477 = SdkType1474[];

type SdkType1476 = undefined | SdkType1477;

type SdkType1475 = { id: string; add?: SdkType1476; remove?: SdkType1476 };

type SdkType1478 = {
  id: string;
  version: string;
  status: SdkType53;
  failed: number;
  tag: string;
  readonly createdAt: string;
  readonly updatedAt: string;
  scope: SdkType1473;
  name: string;
  creatorId: string;
  success: number;
  root: string;
  cpuFree: number;
  memoryFree: number;
  diskFree: number;
  startAt: string;
  now: string;
  running: number;
  region: SdkType1471;
  bindIps?: SdkType67;
  os: string;
  bootAt: string;
};

type SdkType1479 = { id: string; value: SdkType53 };

type SdkType1480 = { commitId: string };

type SdkType1481 = { id: string };

type SdkType1482 = {
  online: SdkType30;
  root: string;
  id: string;
  scope: SdkType1473;
  status: SdkType53;
  createdAt: string;
  updatedAt: string;
  name: string;
  creatorId: string;
  region: SdkType1471;
  bindIps?: SdkType67;
  tag: string;
  version: string;
  failed: number;
  running: number;
  now: string;
  os: string;
  bootAt: string;
  cpuFree: number;
  memoryFree: number;
  diskFree: number;
  startAt: string;
  success: number;
};

type SdkType1483 = { _startIndex: number; _maxResults: number };

type SdkType1486 = {
  online: SdkType30;
  root: string;
  id: string;
  scope: SdkType1473;
  status: SdkType53;
  createdAt: string;
  updatedAt: string;
  name: string;
  creatorId: string;
  region: SdkType1471;
  bindIps?: SdkType67;
  tag: string;
  version: string;
  failed: number;
  running: number;
  now: string;
  os: string;
  bootAt: string;
  cpuFree: number;
  memoryFree: number;
  diskFree: number;
  startAt: string;
  success: number;
};

type SdkType1485 = SdkType1486[];

type SdkType1484 = { rows: SdkType1485; count: number };

type SdkType1488 = undefined | "local" | "remote";

type SdkType1487 = {
  id: string;
  root?: SdkType67;
  name?: SdkType67;
  region?: SdkType1488;
  bindIps?: SdkType67;
};

type SdkType1489 = { id: string };

type SdkType1490 = { id: string };

type SdkType1493 = { sleepMS: number };

type SdkType1492 = {
  success: number;
  running: number;
  failed: number;
  startAt: string;
  bootAt: string;
  now: string;
  cpuFree: number;
  memoryFree: number;
  diskFree: number;
  version: string;
  os: string;
  name: string;
  tag: string;
  params: SdkType1493;
};

type SdkType1496 = { [key: string]: SdkType30 };

type SdkType1495 = undefined | SdkType1496;

type SdkType1494 = { readiness?: SdkType1495 };

type SdkType1491 = SdkType1492 & SdkType1494;

type SdkType1498 = undefined | SdkType1380;

type SdkType1499 = { [key: string]: string };

type SdkType1497 = {
  embedProfiles?: SdkType1498;
  jobQueueNames: SdkType1499;
  resQueueName: string;
  deckBucket?: SdkType67;
  root: string;
  id: string;
  scope: SdkType1473;
  status: SdkType53;
  createdAt: string;
  updatedAt: string;
  name: string;
  creatorId: string;
  region: SdkType1471;
  bindIps?: SdkType67;
  tag: string;
  version: string;
  failed: number;
  running: number;
  now: string;
  os: string;
  bootAt: string;
  cpuFree: number;
  memoryFree: number;
  diskFree: number;
  startAt: string;
  success: number;
};

type SdkType1500 = { id: string };

type SdkType1501 = {
  id: string;
  secret: string;
  root: string;
  scope: SdkType1473;
  status: SdkType53;
  createdAt: string;
  updatedAt: string;
  name: string;
  creatorId: string;
  region: SdkType1471;
  bindIps?: SdkType67;
  tag: string;
  version: string;
  failed: number;
  running: number;
  now: string;
  os: string;
  bootAt: string;
  cpuFree: number;
  memoryFree: number;
  diskFree: number;
  startAt: string;
  success: number;
};

type SdkType1502 = { id: string };

type SdkType1504 = { spaceId: string };

type SdkType1506 = undefined | "manager" | "teammate";

type SdkType1505 = {
  userId?: SdkType67;
  email?: SdkType67;
  mobile?: SdkType67;
  role?: SdkType1506;
  name?: SdkType67;
};

type SdkType1503 = SdkType1504 & SdkType1505;

type SdkType1508 = "manager" | "teammate";

type SdkType1507 = {
  id: string;
  spaceId: string;
  processedBy: string;
  status: "accepted";
  role: SdkType1508;
};

type SdkType1510 = { spaceId: string; requestId: string };

type SdkType1511 = {};

type SdkType1509 = SdkType1510 & SdkType1511;

type SdkType1513 = "active" | "deleting" | "deleted" | "pending_deletion";

type SdkType1515 = {
  category: string;
  code: string;
  count: number;
  advice: string;
};

type SdkType1514 = SdkType1515[];

type SdkType1512 = {
  spaceId: string;
  state: SdkType1513;
  requestId: string;
  requestedAt: string;
  deadline: string;
  nextCheckAt: string;
  phase: string;
  errorCode: string;
  rechargeUnits: string;
  planEnd: string;
  blockers: SdkType1514;
};

type SdkType1516 = { id: string; value: SdkType53 };

type SdkType1517 = {
  id: string;
  type: SdkType45;
  status: SdkType53;
  readonly createdAt: string;
  readonly updatedAt: string;
  name: string;
  avatar?: SdkType7;
  deletedAt?: SdkType7;
  extra?: SdkType56;
  isGuest: boolean;
  rowVersion: number;
  ownerId: string;
  regionId: string;
  switchs: number;
  userNum: number;
  maxUsersNum: number;
  eventSequence: number;
  cohort?: SdkType52;
  customerId?: SdkType7;
  boughtAt?: SdkType7;
  weeklyPackageReceivedAt?: SdkType7;
  freePackageReceivedAt?: SdkType7;
  normalStorageMB: number;
  archiveStorageMB: number;
  storageProfile?: SdkType7;
};

type SdkType1519 = { spaceId: string };

type SdkType1520 = {};

type SdkType1518 = SdkType1519 & SdkType1520;

type SdkType1522 = { spaceId: string };

type SdkType1523 = {};

type SdkType1521 = SdkType1522 & SdkType1523;

type SdkType1524 = { id: string };

type SdkType1526 = {
  plan: SdkType330;
  storageBytes: string;
  storageLimitBytes: string;
};

type SdkType1527 = "leader" | "manager" | "teammate";

type SdkType1528 = { amount: number; initAmount: number };

type SdkType1525 = {
  ownerName: SdkType30;
  maxUsersNum: number;
  maxUploadBytes: number;
  maxMediaUploadBytes: number;
  usage: SdkType1526;
  memberSeatsUsed: number;
  allowReceiveWeeklyPackage: boolean;
  role: SdkType1527;
  credits: SdkType1528;
  inviteCode: SdkType54;
  id: string;
  type: SdkType45;
  status: SdkType53;
  rowVersion: number;
  extra?: SdkType56;
  deletedAt?: SdkType7;
  createdAt: string;
  updatedAt: string;
  name: string;
  avatar?: SdkType7;
  isGuest: boolean;
  ownerId: string;
  regionId: string;
  switchs: number;
  userNum: number;
  eventSequence: number;
  cohort?: SdkType52;
  customerId?: SdkType7;
  boughtAt?: SdkType7;
  weeklyPackageReceivedAt?: SdkType7;
  freePackageReceivedAt?: SdkType7;
  normalStorageMB: number;
  archiveStorageMB: number;
  storageProfile?: SdkType7;
  maxMaterialTokenKNum: number;
  maxMaterialFileMB: number;
  spaceMember: SdkType651;
  maxDecksNum: number;
  maxFileMB: number;
  maxPagesPerDoc: number;
  maxGlossaryNum: number;
  maxGlossaryItemsNum: number;
  weeklyBonusCredits: number;
  supportLevel: SdkType652;
};

type SdkType1531 = "creator"[];

type SdkType1530 = undefined | SdkType1531;

type SdkType1529 = {
  spaceId: string;
  _includes?: SdkType1530;
  _startIndex: number;
  _maxResults: number;
};

type SdkType1535 =
  | "failed"
  | "invited"
  | "inviting"
  | "accepted"
  | "rejected"
  | "revoked";

type SdkType1534 = {
  processedBy?: SdkType7;
  id: string;
  spaceId: string;
  status: SdkType1535;
  name?: SdkType7;
  role: SdkType1527;
  email?: SdkType7;
  mobile?: SdkType7;
  lastSentAt?: SdkType7;
  expiredAt: string;
  creatorId: string;
  createdAt: string;
  updatedAt: string;
};

type SdkType1533 = SdkType1534[];

type SdkType1532 = { rows: SdkType1533; count: number };

type SdkType1536 = { code: string };

type SdkType1538 = {
  id: string;
  spaceId: string;
  status: SdkType677;
  name: string;
  avatar?: SdkType67;
  userId: string;
  role: SdkType1527;
  limit: number;
  mcpWorkerId?: SdkType7;
  creatorId: SdkType30;
  deletedAt?: SdkType7;
  readonly createdAt: string;
  readonly updatedAt: string;
};

type SdkType1537 = { member: SdkType1538; user: SdkType65 };

type SdkType1539 = { _startIndex: number; _maxResults: number };

type SdkType1541 = SdkType1517[];

type SdkType1540 = { rows: SdkType1541; count: number };

type SdkType1542 = {
  spaceId: string;
  _startIndex: number;
  _maxResults: number;
};

type SdkType1546 = "credit" | "spark";

type SdkType1547 =
  | "storage"
  | "ttaskBase"
  | "ttaskMeter"
  | "ttaskConsume"
  | "translation"
  | "toolbox"
  | "layoutDeck"
  | "storyline"
  | "caseDownload"
  | "imageGeneration"
  | "materialConversion"
  | "delivery"
  | "gift"
  | "caseApprovePass"
  | "addPage"
  | "reLayoutPage"
  | "smartLayout"
  | "visualImageLayout"
  | "htmlLayout"
  | "fixHtmlSlide"
  | "addCustomTemplate";

type SdkType1552 = { packageId: string; amount: number };

type SdkType1551 = SdkType1552[];

type SdkType1550 = null | string | number | false | true | SdkType1551;

type SdkType1549 = { [key: string]: SdkType1550 };

type SdkType1548 = undefined | null | SdkType1549;

type SdkType1545 = {
  id: string;
  spaceId: string;
  packageId: string;
  type: SdkType1546;
  name?: SdkType7;
  action: SdkType1547;
  amount: number;
  targetType?: SdkType7;
  targetId?: SdkType7;
  extra?: SdkType1548;
  creatorId: string;
  createdAt: string;
};

type SdkType1544 = SdkType1545[];

type SdkType1543 = { rows: SdkType1544; count: number };

type SdkType1553 = {
  spaceId: string;
  _startIndex: number;
  _maxResults: number;
};

type SdkType1557 =
  | undefined
  | null
  | "subscription_month_starter_t1"
  | "subscription_month_starter_t2"
  | "subscription_month_pro_t1"
  | "subscription_month_pro_t2"
  | "subscription_month_pro_t3"
  | "subscription_year_starter_t1"
  | "subscription_year_starter_t2"
  | "subscription_year_pro_t1"
  | "subscription_year_pro_t2"
  | "subscription_year_pro_t3"
  | "credit_charge_10"
  | "credit_charge_30"
  | "credit_charge_100"
  | "credit_charge_300"
  | "credit_charge_1000"
  | "freeNewbie"
  | "weekly"
  | "caseApprovePass"
  | "invite"
  | "beInvite"
  | "normal";

type SdkType1556 = {
  id: string;
  spaceId: string;
  type: SdkType1546;
  goodsId?: SdkType1557;
  goodsName?: SdkType7;
  orderId?: SdkType7;
  initAmount: number;
  amount: number;
  startTime: string;
  endTime: string;
  createdAt: string;
  updatedAt: string;
};

type SdkType1555 = SdkType1556[];

type SdkType1554 = { rows: SdkType1555; count: number };

type SdkType1558 = { id: string; name: string };

type SdkType1560 = { spaceId: string; requestKey: string };

type SdkType1561 = { waiveUnits?: SdkType67; waivePlanEnd?: SdkType67 };

type SdkType1559 = SdkType1560 & SdkType1561;

type SdkType1563 = {
  name: string;
  size: number;
  path: string;
  type?: SdkType67;
};

type SdkType1562 = { id: string; avatar: SdkType1563 };

type SdkType1567 = "user" | "creator";

type SdkType1566 = SdkType1567[];

type SdkType1565 = undefined | SdkType1566;

type SdkType1564 = {
  spaceId: string;
  _includes?: SdkType1565;
  _startIndex: number;
  _maxResults: number;
};

type SdkType1569 = SdkType1538[];

type SdkType1568 = { rows: SdkType1569; count: number };

type SdkType1570 = { spaceId: string; userId: string; role: SdkType1508 };

type SdkType1572 = "activated" | "suspended";

type SdkType1571 = { spaceId: string; userId: string; status: SdkType1572 };

type SdkType1573 = { spaceId: string; userId: string };

type SdkType1574 = { spaceId: string; userId: string };

type SdkType1575 = { spaceId: string; userId: string; name: string };

type SdkType1576 = { spaceId: string; userId: string; avatar: SdkType1563 };

type SdkType1577 = {
  spaceId: string;
  goodsId: SdkType681;
  successURL: string;
  cancelURL: string;
};

type SdkType1578 = {
  paymentURL: SdkType30;
  id: string;
  spaceId: string;
  customerId?: SdkType7;
  subscriptionId?: SdkType7;
  goodsId: SdkType38;
  outTradeNo?: SdkType7;
  status: SdkType36;
  platform: SdkType37;
  platformData: string;
  amount: number;
  currency: SdkType39;
  credits: number;
  sparks: number;
  days: number;
  finishedAt?: SdkType7;
  closedAt?: SdkType7;
  refundedAt?: SdkType7;
  invoiceSubject?: SdkType7;
  generationId?: SdkType7;
  invoiced?: SdkType6;
  creatorId: string;
  createdAt: string;
  updatedAt: string;
};

type SdkType1579 = {
  id: string;
  object: string;
  api_version: string;
  created: number;
  data: Object;
};

type SdkType1581 = { spaceId: string; fileId: string };

type SdkType1583 = undefined | 3 | 24 | 48;

type SdkType1582 = {
  idempotencyKey?: SdkType67;
  ttl?: SdkType1583;
  label?: SdkType67;
  allowDownload?: SdkType6;
  allowFeedback?: SdkType6;
};

type SdkType1580 = SdkType1581 & SdkType1582;

type SdkType1584 = {
  id: string;
  url: string;
  label: SdkType30;
  expiresAt: string;
  allowDownload: boolean;
  allowFeedback: boolean;
};

type SdkType1586 = { id: string; spaceId: string; fileId: string };

type SdkType1587 = {};

type SdkType1585 = SdkType1586 & SdkType1587;

type SdkType1588 = {
  id: string;
  url: string;
  label: SdkType30;
  expiresAt: string;
  allowDownload: boolean;
  allowFeedback: boolean;
};

type SdkType1590 = { spaceId: string; fileId: string };

type SdkType1591 = {};

type SdkType1589 = SdkType1590 & SdkType1591;

type SdkType1592 = { deletedCount: number };

type SdkType1594 = { spaceId: string; fileId: string };

type SdkType1595 = {};

type SdkType1593 = SdkType1594 & SdkType1595;

type SdkType1598 = {
  id: string;
  url: string;
  label: SdkType30;
  expiresAt: string;
  allowDownload: boolean;
  allowFeedback: boolean;
};

type SdkType1597 = SdkType1598[];

type SdkType1596 = { rows: SdkType1597 };

type SdkType1600 = { id: string; spaceId: string; fileId: string };

type SdkType1601 = {
  idempotencyKey?: SdkType67;
  ttl?: SdkType1583;
  label?: SdkType67;
  allowDownload?: SdkType6;
  allowFeedback?: SdkType6;
};

type SdkType1599 = SdkType1600 & SdkType1601;

type SdkType1602 = {
  id: string;
  url: string;
  label: SdkType30;
  expiresAt: string;
  allowDownload: boolean;
  allowFeedback: boolean;
};

type SdkType1604 = { spaceId: string; fileId: string; id: string };

type SdkType1605 = {};

type SdkType1603 = SdkType1604 & SdkType1605;

type SdkType1606 = { deletedCount: number };

type SdkType1608 = { token: string; readingId: string };

type SdkType1609 = {};

type SdkType1607 = SdkType1608 & SdkType1609;

type SdkType1610 = { url: string; filename?: SdkType67 };

type SdkType1612 = { token: string };

type SdkType1613 = { describe?: SdkType6 };

type SdkType1611 = SdkType1612 & SdkType1613;

type SdkType1616 = {
  page: number;
  url: string;
  width?: SdkType12;
  height?: SdkType12;
};

type SdkType1615 = SdkType1616[];

type SdkType1614 = {
  title: string;
  readingId: string;
  unavailable: boolean;
  allowDownload: boolean;
  allowFeedback: boolean;
  pages: SdkType1615;
  readingKind?: SdkType67;
  totalPages?: SdkType12;
  previewPages?: SdkType12;
  deck?: SdkType1401;
};

type SdkType1618 = {
  token: string;
  readingId: string;
  nickname: string;
  content: string;
};

type SdkType1622 = { page: number };

type SdkType1623 = {};

type SdkType1621 = SdkType1622 & SdkType1623;

type SdkType1620 = undefined | SdkType1621;

type SdkType1619 = { anchor?: SdkType1620 };

type SdkType1617 = SdkType1618 & SdkType1619;

type SdkType1624 = { id: string };

type SdkType1626 = { token: string; readingId: string };

type SdkType1627 = { screenshots?: SdkType6 };

type SdkType1625 = SdkType1626 & SdkType1627;

type SdkType1629 = undefined | SdkType1615;

type SdkType1628 = {
  kind: string;
  pages?: SdkType1629;
  language?: SdkType67;
  url?: SdkType67;
  deck?: SdkType1401;
};

type SdkType1639 = 0[];

type SdkType1638 = { source: SdkType1639 };

type SdkType1640 = {};

type SdkType1637 = SdkType1638 & SdkType1640;

type SdkType1636 = { input_mode: "upload_files"; inputs: SdkType1637 };

type SdkType1641 = { params?: SdkType770 };

type SdkType1635 = SdkType1636 & SdkType1641;

type SdkType1634 = { payload: SdkType1635; file_count: 1 };

type SdkType1642 = {};

type SdkType1633 = SdkType1634 & SdkType1642;

type SdkType1632 = SdkType1633[];

type SdkType1631 = { jobs: SdkType1632; toolId: string };

type SdkType1643 = { spaceId?: SdkType67 };

type SdkType1630 = SdkType1631 & SdkType1643;

type SdkType1646 = string[];

type SdkType1645 = { job_ids: SdkType1646 };

type SdkType1647 = { poll_after_ms: number };

type SdkType1644 = { data: SdkType1645; meta: SdkType1647 };

type SdkType1649 = { toolId: string };

type SdkType1650 = {};

type SdkType1648 = SdkType1649 & SdkType1650;

type SdkType1653 = { version: string; units: string; credits: number };

type SdkType1654 = { method: string; version: number };

type SdkType1652 = {
  tool_id: string;
  enabled: boolean;
  params: SdkType57;
  policy: SdkType57;
  policy_defaults: SdkType57;
  price: SdkType1653;
  required_slave_capability: SdkType1654;
};

type SdkType1651 = { data: SdkType1652 };

type SdkType1657 = "url" | "upload_zip" | "upload_files";

type SdkType1659 = {};

type SdkType1662 = number[];

type SdkType1661 = undefined | SdkType1662;

type SdkType1663 = undefined | 0;

type SdkType1660 = {
  source?: SdkType1661;
  package?: SdkType1663;
  url?: SdkType67;
};

type SdkType1658 = SdkType1659 & SdkType1660;

type SdkType1656 = {
  input_mode: SdkType1657;
  inputs: SdkType1658;
  toolId: string;
};

type SdkType1664 = { params?: SdkType770; spaceId?: SdkType67 };

type SdkType1655 = SdkType1656 & SdkType1664;

type SdkType1666 = { job_id: string; status: "queued" };

type SdkType1665 = { data: SdkType1666; meta: SdkType1647 };

type SdkType1668 = { jobId: string; toolId: string };

type SdkType1669 = {};

type SdkType1667 = SdkType1668 & SdkType1669;

type SdkType1671 = { jobId: string; toolId: string };

type SdkType1672 = { billingSpaceId?: SdkType67 };

type SdkType1670 = SdkType1671 & SdkType1672;

type SdkType1676 = "full" | "partial";

type SdkType1678 = {
  name: string;
  filename: string;
  content_type: string;
  size_bytes: number;
  download_url: string;
  expires_at: string;
};

type SdkType1677 = SdkType1678[];

type SdkType1680 = string[];

type SdkType1679 = undefined | SdkType1680;

type SdkType1675 = {
  status: SdkType1676;
  outputs: SdkType1677;
  warnings?: SdkType1679;
};

type SdkType1674 = { result: SdkType1675; delivery_remaining: number };

type SdkType1673 = { data: SdkType1674 };

type SdkType1683 = "processing" | "failed" | "succeeded" | "queued";

type SdkType1685 = { code: string };

type SdkType1684 = null | SdkType1685;

type SdkType1682 = {
  job_id: string;
  status: SdkType1683;
  progress: SdkType79;
  error: SdkType1684;
  expires_at: string;
  delivery_count: number;
  delivery_limit: 5;
  delivery_remaining: number;
};

type SdkType1681 = { data: SdkType1682; meta: SdkType1647 };

type SdkType1687 = {
  event: "unsupported_format_selected";
  extension: string;
  toolId: string;
};

type SdkType1688 = {};

type SdkType1686 = SdkType1687 & SdkType1688;

type SdkType1690 = { spaceId: string; toolId: string };

type SdkType1691 = { cursor?: SdkType67 };

type SdkType1689 = SdkType1690 & SdkType1691;

type SdkType1694 = SdkType1682[];

type SdkType1693 = { items: SdkType1694; next_cursor: SdkType30 };

type SdkType1692 = { data: SdkType1693 };

type SdkType1696 = { spaceId: string; idempotencyKey: string };

type SdkType1697 = {
  name?: SdkType67;
  bytes?: SdkType12;
  fileId?: SdkType67;
  revisionId?: SdkType67;
  sampleId?: SdkType67;
};

type SdkType1695 = SdkType1696 & SdkType1697;

type SdkType1700 = { url: string; method: string; headers: SdkType57 };

type SdkType1699 = undefined | SdkType1700;

type SdkType1698 = { id: string; upload?: SdkType1699 };

type SdkType1702 = { spaceId: string; id: string };

type SdkType1703 = {};

type SdkType1701 = SdkType1702 & SdkType1703;

type SdkType1705 = { spaceId: string; id: string };

type SdkType1706 = {};

type SdkType1704 = SdkType1705 & SdkType1706;

type SdkType1708 = string[];

type SdkType1709 = "Pro" | "Standard";

type SdkType1707 = {
  before: SdkType1708;
  after: SdkType1708;
  canFull: boolean;
  canGlossary: boolean;
  canEdit: boolean;
  id: string;
  name: string;
  status: string;
  expires: string;
  progress: number;
  from: string;
  to: string;
  version: number;
  trial: boolean;
  credits: number;
  builds: number;
  dirty: boolean;
  sample: boolean;
  model: SdkType1709;
  imageTranslate: boolean;
  useGlossary: boolean;
  tokens: number;
  images: number;
  pages: number;
  translatedImages: number;
  sourceUrl?: SdkType67;
  targetUrl?: SdkType67;
  error?: SdkType67;
};

type SdkType1711 = { spaceId: string; id: string };

type SdkType1712 = {};

type SdkType1710 = SdkType1711 & SdkType1712;

type SdkType1715 = { page: number; source: string; target: string };

type SdkType1714 = SdkType1715[];

type SdkType1713 = { rows: SdkType1714; version: number };

type SdkType1718 = "source" | "target";

type SdkType1717 = { spaceId: string; id: string; kind: SdkType1718 };

type SdkType1719 = {};

type SdkType1716 = SdkType1717 & SdkType1719;

type SdkType1720 = { name: string; processing: boolean; url?: SdkType67 };

type SdkType1722 = { spaceId: string; id: string };

type SdkType1723 = {};

type SdkType1721 = SdkType1722 & SdkType1723;

type SdkType1724 = { rating: string; reasons: SdkType1708; comment: string };

type SdkType1726 = { spaceId: string };

type SdkType1727 = { offset?: SdkType12 };

type SdkType1725 = SdkType1726 & SdkType1727;

type SdkType1730 = {
  id: string;
  name: string;
  status: string;
  expires: string;
  progress: number;
  from: string;
  to: string;
  version: number;
  trial: boolean;
  credits: number;
  builds: number;
  dirty: boolean;
  sample: boolean;
  model: SdkType1709;
  imageTranslate: boolean;
  useGlossary: boolean;
  tokens: number;
  images: number;
  pages: number;
  translatedImages: number;
  error?: SdkType67;
};

type SdkType1729 = SdkType1730[];

type SdkType1728 = {
  rows: SdkType1729;
  count: number;
  uploadMB: number;
  pages: number;
};

type SdkType1735 = { index: number; text: string };

type SdkType1736 = {};

type SdkType1734 = SdkType1735 & SdkType1736;

type SdkType1733 = SdkType1734[];

type SdkType1732 = {
  spaceId: string;
  id: string;
  changes: SdkType1733;
  version: number;
};

type SdkType1737 = {};

type SdkType1731 = SdkType1732 & SdkType1737;

type SdkType1739 = { spaceId: string; id: string };

type SdkType1740 = {};

type SdkType1738 = SdkType1739 & SdkType1740;

type SdkType1742 = { spaceId: string; id: string };

type SdkType1743 = {};

type SdkType1741 = SdkType1742 & SdkType1743;

type SdkType1745 = { spaceId: string };

type SdkType1746 = {};

type SdkType1744 = SdkType1745 & SdkType1746;

type SdkType1749 = { id: string; name: string };

type SdkType1748 = SdkType1749[];

type SdkType1747 = { rows: SdkType1748 };

type SdkType1751 = {
  spaceId: string;
  id: string;
  kind: SdkType1718;
  name: string;
  version: number;
  idempotencyKey: string;
};

type SdkType1752 = { folderId?: SdkType67 };

type SdkType1750 = SdkType1751 & SdkType1752;

type SdkType1753 = {
  processing: boolean;
  fileId?: SdkType67;
  uploadId?: SdkType67;
};

type SdkType1755 = {
  spaceId: string;
  id: string;
  from: SdkType609;
  to: SdkType609;
  model: SdkType1709;
  imageTranslate: boolean;
  useGlossary: boolean;
  idempotencyKey: string;
};

type SdkType1756 = {};

type SdkType1754 = SdkType1755 & SdkType1756;

type SdkType1759 = "up" | "down";

type SdkType1760 = string[];

type SdkType1758 = {
  rating: SdkType1759;
  reasons: SdkType1760;
  comment: string;
  spaceId: string;
  id: string;
};

type SdkType1761 = {};

type SdkType1757 = SdkType1758 & SdkType1761;

type SdkType1763 = {
  spaceId: string;
  targetType: SdkType547;
  targetId: string;
  expectedRowVersion: number;
};

type SdkType1764 = { recursive?: SdkType6 };

type SdkType1762 = SdkType1763 & SdkType1764;

type SdkType1766 = { spaceId: string };

type SdkType1767 = { cursor?: SdkType67; limit?: SdkType12 };

type SdkType1765 = SdkType1766 & SdkType1767;

type SdkType1769 = SdkType546[];

type SdkType1768 = { items: SdkType1769; nextCursor: SdkType30 };

type SdkType1771 = {
  spaceId: string;
  entryId: string;
  expectedRowVersion: number;
};

type SdkType1772 = {};

type SdkType1770 = SdkType1771 & SdkType1772;

type SdkType1773 = { targetType: SdkType547; targetId: string };

type SdkType1775 = {
  spaceId: string;
  name: string;
  bytes: number;
  sha256: string;
  expectedCurrentRevisionId: SdkType30;
};

type SdkType1776 = {
  fileId?: SdkType67;
  mediaType?: SdkType67;
  documentMetadata?: SdkType500;
  multipart?: SdkType6;
  idempotencyKey?: SdkType67;
};

type SdkType1774 = SdkType1775 & SdkType1776;

type SdkType1779 = { url: string; method: string; headers: SdkType57 };

type SdkType1778 = undefined | SdkType1779;

type SdkType1782 = { number: number; etag: string };

type SdkType1781 = SdkType1782[];

type SdkType1780 = undefined | SdkType1781;

type SdkType1777 = {
  id: string;
  spaceId: string;
  targetFileId: SdkType30;
  name: string;
  bytes: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  expectedCurrentRevisionId?: SdkType7;
  expectedSha256?: SdkType7;
  expiredAt?: SdkType7;
  errorCode?: SdkType7;
  committedRevisionId?: SdkType7;
  multipart?: SdkType6;
  upload?: SdkType1778;
  parts?: SdkType1780;
};

type SdkType1784 = { spaceId: string; id: string };

type SdkType1789 = { number: number; etag: string };

type SdkType1790 = {};

type SdkType1788 = SdkType1789 & SdkType1790;

type SdkType1787 = SdkType1788[];

type SdkType1786 = undefined | SdkType1787;

type SdkType1785 = { parts?: SdkType1786 };

type SdkType1783 = SdkType1784 & SdkType1785;

type SdkType1793 = { url: string; method: string; headers: SdkType57 };

type SdkType1792 = undefined | SdkType1793;

type SdkType1796 = { number: number; etag: string };

type SdkType1795 = SdkType1796[];

type SdkType1794 = undefined | SdkType1795;

type SdkType1791 = {
  id: string;
  spaceId: string;
  targetFileId: SdkType30;
  name: string;
  bytes: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  expectedCurrentRevisionId?: SdkType7;
  expectedSha256?: SdkType7;
  expiredAt?: SdkType7;
  errorCode?: SdkType7;
  committedRevisionId?: SdkType7;
  multipart?: SdkType6;
  upload?: SdkType1792;
  parts?: SdkType1794;
};

type SdkType1798 = { spaceId: string; id: string };

type SdkType1799 = {};

type SdkType1797 = SdkType1798 & SdkType1799;

type SdkType1802 = { url: string; method: string; headers: SdkType57 };

type SdkType1801 = undefined | SdkType1802;

type SdkType1805 = { number: number; etag: string };

type SdkType1804 = SdkType1805[];

type SdkType1803 = undefined | SdkType1804;

type SdkType1800 = {
  id: string;
  spaceId: string;
  targetFileId: SdkType30;
  name: string;
  bytes: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  expectedCurrentRevisionId?: SdkType7;
  expectedSha256?: SdkType7;
  expiredAt?: SdkType7;
  errorCode?: SdkType7;
  committedRevisionId?: SdkType7;
  multipart?: SdkType6;
  upload?: SdkType1801;
  parts?: SdkType1803;
};

type SdkType1808 = number[];

type SdkType1807 = { spaceId: string; id: string; partNumbers: SdkType1808 };

type SdkType1809 = {};

type SdkType1806 = SdkType1807 & SdkType1809;

type SdkType1812 = {
  number: number;
  url: string;
  method: string;
  headers?: SdkType504;
};

type SdkType1811 = SdkType1812[];

type SdkType1810 = { id: string; parts: SdkType1811 };

type SdkType1814 = { spaceId: string; id: string };

type SdkType1815 = {};

type SdkType1813 = SdkType1814 & SdkType1815;

type SdkType1816 = {
  id: string;
  mobile: string;
  oldCode?: SdkType67;
  newCode: string;
};

type SdkType1817 = { id: string; value: SdkType42 };

type SdkType1818 = { id: string; value: SdkType53 };

type SdkType1819 = { id: string };

type SdkType1821 = { amount: number; initAmount: number };

type SdkType1820 = {
  credits: SdkType1821;
  id: string;
  clerkUserId?: SdkType7;
  isGuest: boolean;
  spaceIds: SdkType66;
  lastBoughtAt?: SdkType7;
  expiredAt?: SdkType7;
  name: string;
  avatar: string;
  avatarURL?: SdkType7;
  renamedAt?: SdkType7;
  avatarModifiedAt?: SdkType7;
  wechatUnionId?: SdkType7;
  mobileCountryCode?: SdkType7;
  mobile?: SdkType7;
  email?: SdkType7;
  status: SdkType53;
  role: SdkType42;
  loginTimes: number;
  referrerUserId?: SdkType7;
  referrerDeviceType?: SdkType7;
  lastSignedAt?: SdkType67;
  clientIp?: SdkType7;
  country?: SdkType7;
  province?: SdkType7;
  city?: SdkType7;
  distributorId?: SdkType7;
  activeAt?: SdkType7;
  deletedAt?: SdkType7;
  deletorId?: SdkType7;
  lang: SdkType68;
  wechatAccount?: SdkType69;
  createdAt: string;
  updatedAt: string;
};

type SdkType1822 = { _startIndex: number; _maxResults: number };

type SdkType1823 = { rows: SdkType64; count: number };

type SdkType1824 = {
  _full: string;
  deviceId?: SdkType67;
  deviceType?: SdkType308;
  referrerUserId?: SdkType67;
};

type SdkType1825 = { id: string; lang: SdkType68 };

type SdkType1826 = { userId: string };

type SdkType1827 = { success: boolean };

type SdkType1828 = {
  timestamp: string;
  nonce: string;
  signature: string;
  echostr?: SdkType67;
  __raw?: SdkType67;
};

type SdkType1830 = { uid: string; verifier: string };

type SdkType1831 = {};

type SdkType1829 = SdkType1830 & SdkType1831;

type SdkType1832 = { cancelled: true };

type SdkType1833 = { url: string; deviceType?: SdkType308 };

type SdkType1834 = {
  nonceStr: string;
  timestamp: number;
  signature: string;
  appId: string;
};

type SdkType1835 = { [key: string]: never };

type SdkType1836 = { official: boolean; website: boolean };

type SdkType1838 = {};

type SdkType1839 = { _?: SdkType12; deviceType?: SdkType308 };

type SdkType1837 = SdkType1838 & SdkType1839;

type SdkType1840 = {
  uid: string;
  url: string;
  verifier: string;
  expiresAt: number;
};

type SdkType1842 = {};

type SdkType1843 = { returnTo?: SdkType67 };

type SdkType1841 = SdkType1842 & SdkType1843;

type SdkType1844 = {
  state: string;
  verifier: string;
  expiresAt: number;
  appId: string;
  redirectUri: string;
};

type SdkType1846 = { state: string; verifier: string; code: string };

type SdkType1847 = {};

type SdkType1845 = SdkType1846 & SdkType1847;

type SdkType1848 = { token: string; returnTo: string };
export type DeckbaseApi = {
  "accessGrant.add": { params: SdkType1; result: SdkType8 };
  "accessGrant.list": { params: SdkType9; result: SdkType13 };
  "accessGrant.modify": { params: SdkType16; result: SdkType19 };
  "accessGrant.remove": { params: SdkType20; result: null };
  "admin.albumReports": { params: SdkType23; result: SdkType26 };
  "admin.delCache": { params: SdkType31; result: void };
  "admin.orders": { params: SdkType32; result: SdkType33 };
  "admin.restoreAlbum": { params: SdkType46; result: SdkType49 };
  "admin.space": { params: SdkType50; result: SdkType51 };
  "admin.spaces": { params: SdkType58; result: SdkType59 };
  "admin.users": { params: SdkType62; result: SdkType63 };
  "album.add": { params: SdkType74; result: SdkType57 };
  "album.adjust": { params: SdkType98; result: SdkType57 };
  "album.batch": { params: SdkType101; result: SdkType57 };
  "album.customers": { params: SdkType104; result: SdkType57 };
  "album.detail": { params: SdkType107; result: SdkType57 };
  "album.events": { params: SdkType110; result: SdkType57 };
  "album.findCustomerUser": { params: SdkType113; result: SdkType57 };
  "album.history": { params: SdkType116; result: SdkType57 };
  "album.impact": { params: SdkType119; result: SdkType57 };
  "album.levels": { params: SdkType122; result: SdkType57 };
  "album.list": { params: SdkType125; result: SdkType57 };
  "album.metrics": { params: SdkType128; result: SdkType57 };
  "album.modify": { params: SdkType131; result: SdkType57 };
  "album.pause": { params: SdkType134; result: SdkType57 };
  "album.prepare": { params: SdkType137; result: SdkType57 };
  "album.remove": { params: SdkType140; result: SdkType57 };
  "album.removeLevel": { params: SdkType143; result: SdkType57 };
  "album.resume": { params: SdkType146; result: SdkType57 };
  "album.revoke": { params: SdkType149; result: SdkType57 };
  "album.revokeVoucher": { params: SdkType152; result: SdkType57 };
  "album.saveCustomer": { params: SdkType155; result: SdkType57 };
  "album.saveLevel": { params: SdkType159; result: SdkType57 };
  "album.stop": { params: SdkType162; result: SdkType57 };
  "album.subscriptions": { params: SdkType165; result: SdkType57 };
  "album.voucherCode": { params: SdkType168; result: SdkType57 };
  "album.vouchers": { params: SdkType171; result: SdkType57 };
  "albumPayment.checkout": { params: SdkType174; result: SdkType57 };
  "albumPayment.order": { params: SdkType178; result: SdkType57 };
  "albumPayment.orders": { params: SdkType181; result: SdkType57 };
  "albumPayment.refund": { params: SdkType184; result: SdkType57 };
  "albumPayment.refunds": { params: SdkType197; result: SdkType57 };
  "albumPublic.claim": { params: SdkType200; result: SdkType203 };
  "albumPublic.detail": { params: SdkType209; result: SdkType212 };
  "albumPublic.directory": { params: SdkType225; result: SdkType228 };
  "albumPublic.download": { params: SdkType232; result: SdkType235 };
  "albumPublic.redeem": { params: SdkType236; result: SdkType203 };
  "albumPublic.report": { params: SdkType239; result: SdkType243 };
  "albumPublic.subscribe": { params: SdkType244; result: SdkType203 };
  "albumPublic.subscription": { params: SdkType247; result: SdkType203 };
  "albumPublic.view": { params: SdkType250; result: SdkType253 };
  "apiKey.add": { params: SdkType259; result: SdkType263 };
  "apiKey.list": { params: SdkType264; result: SdkType267 };
  "apiKey.remove": { params: SdkType270; result: null };
  "artifact.content": { params: SdkType273; result: SdkType276 };
  "artifact.detail": { params: SdkType273; result: SdkType277 };
  "artifact.items": { params: SdkType273; result: SdkType278 };
  "artifact.list": { params: SdkType281; result: SdkType284 };
  "artifact.remove": { params: SdkType273; result: SdkType286 };
  "attachment.add": { params: SdkType287; result: SdkType290 };
  "attachment.list": { params: SdkType291; result: SdkType294 };
  "attachment.remove": { params: SdkType297; result: SdkType300 };
  "auditEvent.list": { params: SdkType301; result: SdkType304 };
  "auth.addByClerk": { params: SdkType307; result: SdkType309 };
  "auth.addByVerifyCode": { params: SdkType312; result: SdkType313 };
  "auth.addByWechat": { params: SdkType314; result: SdkType309 };
  "auth.checkSceneScan": { params: SdkType317; result: SdkType320 };
  "auth.detail": { params: unknown; result: SdkType322 };
  "auth.remove": { params: undefined; result: boolean };
  "billing.admin": { params: SdkType325; result: SdkType326 };
  "billing.change": { params: SdkType349; result: SdkType351 };
  "billing.checkin": { params: SdkType355; result: SdkType327 };
  "billing.checkout": { params: SdkType356; result: SdkType359 };
  "billing.detail": { params: SdkType365; result: SdkType366 };
  "billing.records": { params: SdkType371; result: SdkType372 };
  "billing.rewards": { params: SdkType378; result: SdkType379 };
  "billing.traffic": { params: SdkType380; result: SdkType385 };
  "captcha.add": { params: SdkType388; result: SdkType389 };
  "cliAuth.cancel": { params: SdkType390; result: SdkType393 };
  "cliAuth.create": { params: SdkType395; result: SdkType399 };
  "cliAuth.decision": { params: SdkType400; result: SdkType405 };
  "cliAuth.detail": { params: SdkType406; result: SdkType409 };
  "cliAuth.exchange": { params: SdkType410; result: SdkType413 };
  "conversion.add": { params: SdkType418; result: SdkType427 };
  "conversion.content": { params: SdkType438; result: SdkType441 };
  "conversion.detail": { params: SdkType445; result: SdkType427 };
  "conversion.list": { params: SdkType448; result: SdkType451 };
  "conversion.retry": { params: SdkType445; result: SdkType427 };
  "conversion.screenshots": { params: SdkType457; result: SdkType454 };
  "deckOperation.detail": { params: SdkType460; result: SdkType461 };
  "deletionJob.detail": { params: SdkType462; result: SdkType286 };
  "demand.destroy": { params: SdkType465; result: SdkType466 };
  "demand.newEmail": { params: SdkType468; result: SdkType469 };
  "demand.newMobile": { params: SdkType470; result: SdkType471 };
  "demand.oldEmail": { params: SdkType472; result: SdkType473 };
  "demand.oldMobile": { params: SdkType474; result: SdkType475 };
  "demand.user": { params: SdkType476; result: SdkType477 };
  "demand.verify": { params: SdkType478; result: SdkType480 };
  "file.add": { params: SdkType481; result: SdkType501 };
  "file.content": { params: SdkType507; result: SdkType510 };
  "file.creationDetail": { params: SdkType511; result: SdkType514 };
  "file.detail": { params: SdkType516; result: SdkType519 };
  "file.download": { params: SdkType521; result: SdkType524 };
  "file.list": { params: SdkType525; result: SdkType531 };
  "file.modify": { params: SdkType534; result: SdkType538 };
  "file.move": { params: SdkType539; result: SdkType542 };
  "file.remove": { params: SdkType543; result: SdkType546 };
  "fileLink.addQuote": { params: SdkType548; result: SdkType551 };
  "fileLink.list": { params: SdkType553; result: SdkType556 };
  "fileLink.removeQuote": { params: SdkType559; result: null };
  "fileRef.add": { params: SdkType562; result: SdkType565 };
  "fileRef.list": { params: SdkType567; result: SdkType570 };
  "fileRef.remove": { params: SdkType572; result: SdkType575 };
  "folder.add": { params: SdkType576; result: SdkType579 };
  "folder.detail": { params: SdkType580; result: SdkType583 };
  "folder.list": { params: SdkType584; result: SdkType587 };
  "folder.modify": { params: SdkType590; result: SdkType593 };
  "folder.move": { params: SdkType594; result: SdkType597 };
  "folder.package": { params: SdkType598; result: any };
  "folder.packageSummary": { params: SdkType599; result: SdkType600 };
  "folder.remove": { params: SdkType604; result: SdkType546 };
  "glossary.add": { params: SdkType607; result: SdkType611 };
  "glossary.detail": { params: SdkType612; result: SdkType611 };
  "glossary.list": { params: SdkType615; result: SdkType618 };
  "glossary.modify": { params: SdkType620; result: SdkType611 };
  "glossary.remove": { params: SdkType623; result: SdkType626 };
  "glossary.removeByTargetLang": { params: SdkType627; result: SdkType626 };
  "home.index": { params: SdkType630; result: SdkType631 };
  "invite.remove": { params: SdkType661; result: void };
  "invite.resendInfo": { params: SdkType662; result: void };
  "my.addSpace": { params: SdkType663; result: SdkType664 };
  "my.respondSpaceInvite": { params: SdkType665; result: SdkType667 };
  "my.spaceInvites": { params: SdkType670; result: SdkType671 };
  "my.spaces": { params: SdkType674; result: SdkType675 };
  "order.addByAdmin": { params: SdkType678; result: SdkType679 };
  "order.addByAlipay": { params: SdkType680; result: SdkType684 };
  "order.addByWechat": { params: SdkType685; result: SdkType689 };
  "order.deliver": { params: SdkType692; result: SdkType693 };
  "order.detail": { params: SdkType694; result: SdkType695 };
  "order.setInvoice": { params: SdkType696; result: SdkType697 };
  "order.status": { params: SdkType698; result: SdkType699 };
  "payment.notifyFromAlipay": { params: SdkType701; result: SdkType703 };
  "payment.notifyFromWechat": { params: SdkType704; result: void };
  "permission.detail": { params: SdkType706; result: SdkType709 };
  "region.list": { params: SdkType711; result: SdkType714 };
  "revision.add": { params: SdkType717; result: SdkType720 };
  "revision.content": { params: SdkType722; result: SdkType725 };
  "revision.detail": { params: SdkType726; result: SdkType720 };
  "revision.enableDeckPreview": { params: SdkType729; result: any };
  "revision.list": { params: SdkType730; result: SdkType733 };
  "revision.presentation": { params: SdkType736; result: SdkType739 };
  "revision.remove": { params: SdkType743; result: SdkType746 };
  "revision.restore": { params: SdkType747; result: SdkType750 };
  "revisionFeedback.list": { params: SdkType751; result: SdkType754 };
  "revisionFeedback.remove": { params: SdkType757; result: SdkType57 };
  "revisionFeedback.resolve": { params: SdkType760; result: SdkType57 };
  "search.answer": { params: SdkType763; result: SdkType773 };
  "search.capabilities": { params: SdkType877; result: SdkType880 };
  "search.coverage": { params: SdkType1007; result: SdkType841 };
  "search.deployment": { params: SdkType1010; result: SdkType1013 };
  "search.evidence": { params: SdkType1018; result: SdkType1025 };
  "search.find": { params: SdkType1035; result: SdkType1041 };
  "search.largest": { params: SdkType1068; result: SdkType1072 };
  "search.query": { params: SdkType1075; result: SdkType1041 };
  "search.sections": { params: SdkType1078; result: SdkType1081 };
  "search.segment": { params: SdkType1085; result: SdkType1088 };
  "search.transcript": { params: SdkType1089; result: SdkType1092 };
  "search.usage": { params: SdkType1095; result: SdkType1098 };
  "searchIndex.detail": { params: SdkType1101; result: SdkType1104 };
  "searchIndex.list": { params: SdkType1137; result: SdkType1140 };
  "searchIndex.rebuild": { params: SdkType1142; result: SdkType1145 };
  "searchSetting.detail": { params: SdkType1146; result: SdkType1149 };
  "searchSetting.modify": { params: SdkType1158; result: SdkType1161 };
  "sharePage.activity": { params: SdkType1162; result: SdkType1166 };
  "sharePage.add": { params: SdkType1169; result: SdkType1182 };
  "sharePage.addItem": { params: SdkType1188; result: SdkType1196 };
  "sharePage.attachments": { params: SdkType1199; result: SdkType1202 };
  "sharePage.audit": { params: SdkType1206; result: SdkType1209 };
  "sharePage.channelCost": { params: SdkType1212; result: SdkType1216 };
  "sharePage.configureGate": { params: SdkType1217; result: SdkType1240 };
  "sharePage.detail": { params: SdkType1241; result: SdkType1244 };
  "sharePage.earnings": { params: SdkType1257; result: SdkType1260 };
  "sharePage.editAttachments": { params: SdkType1265; result: SdkType1271 };
  "sharePage.grants": { params: SdkType1272; result: SdkType1275 };
  "sharePage.impact": { params: SdkType1278; result: SdkType1281 };
  "sharePage.importWhitelist": { params: SdkType1282; result: SdkType1285 };
  "sharePage.list": { params: SdkType1287; result: SdkType1290 };
  "sharePage.manageWhitelist": { params: SdkType1292; result: SdkType1298 };
  "sharePage.modify": { params: SdkType1299; result: SdkType1182 };
  "sharePage.modifyItem": { params: SdkType1304; result: SdkType1308 };
  "sharePage.modifyWhitelist": { params: SdkType1309; result: SdkType1315 };
  "sharePage.orders": { params: SdkType1316; result: SdkType1319 };
  "sharePage.prepare": { params: SdkType1322; result: SdkType1325 };
  "sharePage.preview": { params: SdkType1328; result: SdkType1332 };
  "sharePage.refund": { params: SdkType1337; result: SdkType1340 };
  "sharePage.remove": { params: SdkType1341; result: SdkType1182 };
  "sharePage.removeItem": { params: SdkType1344; result: SdkType1347 };
  "sharePage.reorder": { params: SdkType1348; result: SdkType1351 };
  "sharePage.restore": { params: SdkType1352; result: SdkType1182 };
  "sharePage.revoke": { params: SdkType1355; result: SdkType1358 };
  "sharePage.settlement": { params: SdkType1359; result: SdkType1363 };
  "sharePage.submissions": { params: SdkType1364; result: SdkType1367 };
  "sharePage.summary": { params: SdkType1370; result: SdkType1373 };
  "sharePage.whitelistRows": { params: SdkType1374; result: SdkType1377 };
  "sharePage.whitelists": { params: SdkType1381; result: SdkType1384 };
  "sharePublic.attachments": { params: SdkType1391; result: SdkType1202 };
  "sharePublic.delivery": { params: SdkType1394; result: SdkType1398 };
  "sharePublic.document": { params: SdkType1407; result: SdkType1410 };
  "sharePublic.gates": { params: SdkType1419; result: SdkType1422 };
  "sharePublic.metadata": { params: SdkType1431; result: SdkType1434 };
  "sharePublic.open": { params: SdkType1438; result: SdkType1441 };
  "sharePublic.order": { params: SdkType1446; result: SdkType1449 };
  "sharePublic.recover": { params: SdkType1450; result: SdkType1454 };
  "sharePublic.session": { params: SdkType1456; result: SdkType1459 };
  "sharePublic.unlock": { params: SdkType1460; result: SdkType1463 };
  "sharePublic.verify": { params: SdkType1465; result: SdkType1468 };
  "slave.add": { params: SdkType1470; result: SdkType1472 };
  "slave.changeScopes": { params: SdkType1475; result: SdkType1478 };
  "slave.changeStatus": { params: SdkType1479; result: SdkType1478 };
  "slave.deploy": { params: SdkType1480; result: void };
  "slave.detail": { params: SdkType1481; result: SdkType1482 };
  "slave.list": { params: SdkType1483; result: SdkType1484 };
  "slave.modify": { params: SdkType1487; result: SdkType1478 };
  "slave.reload": { params: SdkType1489; result: void };
  "slave.remove": { params: SdkType1490; result: void };
  "slave.report": { params: SdkType1491; result: SdkType1497 };
  "slave.resetSecret": { params: SdkType1500; result: SdkType1501 };
  "slave.stop": { params: SdkType1502; result: void };
  "space.addInvite": { params: SdkType1503; result: SdkType1507 };
  "space.cancelDeletion": { params: SdkType1509; result: SdkType1512 };
  "space.changeStatus": { params: SdkType1516; result: SdkType1517 };
  "space.deletionPreflight": { params: SdkType1518; result: SdkType1512 };
  "space.deletionStatus": { params: SdkType1521; result: SdkType1512 };
  "space.detail": { params: SdkType1524; result: SdkType1525 };
  "space.invites": { params: SdkType1529; result: SdkType1532 };
  "space.joinByInviteCode": { params: SdkType1536; result: SdkType1537 };
  "space.list": { params: SdkType1539; result: SdkType1540 };
  "space.packageLogs": { params: SdkType1542; result: SdkType1543 };
  "space.packages": { params: SdkType1553; result: SdkType1554 };
  "space.receiveWeeklyPackage": { params: SdkType355; result: SdkType327 };
  "space.rename": { params: SdkType1558; result: SdkType1517 };
  "space.requestDeletion": { params: SdkType1559; result: SdkType1512 };
  "space.setAvatar": { params: SdkType1562; result: SdkType1517 };
  "space.users": { params: SdkType1564; result: SdkType1568 };
  "spaceUser.changeRole": { params: SdkType1570; result: boolean };
  "spaceUser.changeStatus": { params: SdkType1571; result: boolean };
  "spaceUser.detail": { params: SdkType1573; result: SdkType1538 };
  "spaceUser.remove": { params: SdkType1574; result: boolean };
  "spaceUser.rename": { params: SdkType1575; result: boolean };
  "spaceUser.setAvatar": { params: SdkType1576; result: SdkType1538 };
  "stripe.addOrder": { params: SdkType1577; result: SdkType1578 };
  "stripe.callback": { params: SdkType1579; result: void };
  "temporaryLink.create": { params: SdkType1580; result: SdkType1584 };
  "temporaryLink.detail": { params: SdkType1585; result: SdkType1588 };
  "temporaryLink.disable": { params: SdkType1589; result: SdkType1592 };
  "temporaryLink.list": { params: SdkType1593; result: SdkType1596 };
  "temporaryLink.modify": { params: SdkType1599; result: SdkType1602 };
  "temporaryLink.remove": { params: SdkType1603; result: SdkType1606 };
  "temporaryPublic.download": { params: SdkType1607; result: SdkType1610 };
  "temporaryPublic.open": { params: SdkType1611; result: SdkType1614 };
  "temporaryPublic.submit": { params: SdkType1617; result: SdkType1624 };
  "temporaryPublic.view": { params: SdkType1625; result: SdkType1628 };
  "tool.batch": { params: SdkType1630; result: SdkType1644 };
  "tool.capabilities": { params: SdkType1648; result: SdkType1651 };
  "tool.create": { params: SdkType1655; result: SdkType1665 };
  "tool.delete": { params: SdkType1667; result: null };
  "tool.delivery": { params: SdkType1670; result: SdkType1673 };
  "tool.detail": { params: SdkType1667; result: SdkType1681 };
  "tool.formatInterest": { params: SdkType1686; result: null };
  "tool.list": { params: SdkType1689; result: SdkType1692 };
  "translation.add": { params: SdkType1695; result: SdkType1698 };
  "translation.complete": { params: SdkType1701; result: SdkType626 };
  "translation.detail": { params: SdkType1704; result: SdkType1707 };
  "translation.diff": { params: SdkType1710; result: SdkType1713 };
  "translation.down": { params: SdkType1716; result: SdkType1720 };
  "translation.feedback": { params: SdkType1721; result: SdkType1724 };
  "translation.list": { params: SdkType1725; result: SdkType1728 };
  "translation.modifyAfter": { params: SdkType1731; result: SdkType626 };
  "translation.remove": { params: SdkType1738; result: SdkType626 };
  "translation.resnapImage": { params: SdkType1741; result: SdkType626 };
  "translation.samples": { params: SdkType1744; result: SdkType1747 };
  "translation.save": { params: SdkType1750; result: SdkType1753 };
  "translation.start": { params: SdkType1754; result: SdkType626 };
  "translation.submitFeedback": { params: SdkType1757; result: SdkType626 };
  "trash.add": { params: SdkType1762; result: SdkType546 };
  "trash.list": { params: SdkType1765; result: SdkType1768 };
  "trash.purge": { params: SdkType1770; result: SdkType286 };
  "trash.restore": { params: SdkType1770; result: SdkType1773 };
  "uploadSession.add": { params: SdkType1774; result: SdkType1777 };
  "uploadSession.complete": { params: SdkType1783; result: SdkType1791 };
  "uploadSession.detail": { params: SdkType1797; result: SdkType1800 };
  "uploadSession.parts": { params: SdkType1806; result: SdkType1810 };
  "uploadSession.remove": { params: SdkType1813; result: null };
  "user.changeMobile": { params: SdkType1816; result: SdkType65 };
  "user.changeRole": { params: SdkType1817; result: SdkType65 };
  "user.changeStatus": { params: SdkType1818; result: SdkType65 };
  "user.detail": { params: SdkType1819; result: SdkType1820 };
  "user.list": { params: SdkType1822; result: SdkType1823 };
  "user.self": { params: SdkType1824; result: SdkType41 };
  "user.setLang": { params: SdkType1825; result: SdkType65 };
  "user.unlinkWechat": { params: SdkType1826; result: SdkType1827 };
  "wechat.callback": { params: SdkType1828; result: string };
  "wechat.cancelLogin": { params: SdkType1829; result: SdkType1832 };
  "wechat.jsapiSignature": { params: SdkType1833; result: SdkType1834 };
  "wechat.loginOptions": { params: SdkType1835; result: SdkType1836 };
  "wechat.sceneQrcode": { params: SdkType1837; result: SdkType1840 };
  "wechat.websiteLogin": { params: SdkType1841; result: SdkType1844 };
  "wechat.websiteSession": { params: SdkType1845; result: SdkType1848 };
};
export type Method = keyof DeckbaseApi;
export type Params<M extends Method> = DeckbaseApi[M]["params"];
export type Result<M extends Method> = DeckbaseApi[M]["result"];
export type Wire<T> = 0 extends 1 & T
  ? any
  : T extends Date
    ? string
    : T extends { toJSON: (...args: any[]) => infer R }
      ? Wire<R>
      : T extends readonly (infer I)[]
        ? Wire<I>[]
        : T extends object
          ? { [K in keyof T]: Wire<T[K]> }
          : T;
export interface RequestOptions {
  headers?: HeadersInit;
  signal?: AbortSignal;
  credentials?: RequestCredentials;
}
export interface RealtimeEvent {
  type: "ready" | "invalidate" | "resync" | "auth-expired" | "wechat-login";
  id?: string;
  domain?: string;
  spaceId?: string;
  resourceId?: string;
  fileId?: string;
  folderId?: string | null;
  revisionId?: string;
  access?: boolean;
}
export interface SubscribeEventsOptions {
  wechatLogin?: { uid: string; verifier: string };
  signal: AbortSignal;
  onEvent: (event: RealtimeEvent) => void;
  onState?: (state: "connecting" | "ready" | "offline") => void;
}

export type ToolUploadMethod = Extract<Method, "tool.create" | "tool.batch">;
export interface ToolUploadFile {
  file: Blob;
  filename?: string;
}
export type AvatarMethod = Extract<
  Method,
  "space.setAvatar" | "spaceUser.setAvatar"
>;
export type AvatarParams<M extends AvatarMethod> = Omit<Params<M>, "avatar"> & {
  avatar: Blob;
  filename?: string;
};
export declare function createClient(
  baseURL: string,
  credential: string,
  request?: typeof fetch,
  clientUUID?: string,
): {
  call<M extends Method>(
    method: M,
    params: Params<M>,
    options?: RequestOptions,
  ): Promise<Result<M>>;
  subscribeEvents(options: SubscribeEventsOptions): Promise<void>;
  uploadTool<M extends ToolUploadMethod>(
    method: M,
    params: Params<M>,
    files: readonly ToolUploadFile[],
    options?: RequestOptions,
  ): Promise<Result<M>>;
  uploadAvatar<M extends AvatarMethod>(
    method: M,
    params: AvatarParams<M>,
    options?: RequestOptions,
  ): Promise<Result<M>>;
};
