/** @odoo-module */

import { registry } from "@web/core/registry";
import { PaymentNeatWorldpay } from "@pos_neatworldpay/app/payment_neatworldpay";

registry.category("pos_payment_providers").add("neatworldpay", PaymentNeatWorldpay);
