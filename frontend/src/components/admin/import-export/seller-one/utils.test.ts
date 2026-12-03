import { describe, expect, it } from "vitest";
import type { SellerOneMatchRule, SellerOneSupplierProductItem } from "@/types/Vanille";
import { buildInitialSearchFromRow } from "./utils";

const yslRule: SellerOneMatchRule = {
    id: 28,
    supplier_id: 1,
    pattern: "YSL",
    replacement: "Yves Saint Laurent",
    is_active: true,
    sort_order: 0,
};

function row(overrides: Partial<SellerOneSupplierProductItem> = {}): SellerOneSupplierProductItem {
    return {
        id: 1,
        supplier: { id: 1, name: "EDP", code: "edp" },
        external_name: "YSL Black Opium (L)  test 90ml edp",
        external_slug: null,
        external_url: "supplier-xls://edp",
        is_linked: false,
        is_active: true,
        link_parsing_active: true,
        last_seen_at: null,
        code: "x",
        supplier_price: null,
        price_file_in_stock: null,
        catalog_supplier_channel_available: null,
        parsed: { brand: null, product_name: "YSL Black Opium" },
        is_new: false,
        match_confidence: 0,
        status: "unlinked",
        ...overrides,
    };
}

describe("buildInitialSearchFromRow title rules", () => {
    it("replaces YSL with the catalog brand for the row supplier", () => {
        expect(buildInitialSearchFromRow(row(), [yslRule])).toBe("Yves Saint Laurent Black Opium");
    });

    it("leaves the raw name when the rule belongs to another supplier or is inactive", () => {
        expect(buildInitialSearchFromRow(row(), [{ ...yslRule, supplier_id: 3 }])).toBe("YSL Black Opium");
        expect(buildInitialSearchFromRow(row(), [{ ...yslRule, is_active: false }])).toBe("YSL Black Opium");
    });

    it("does not replace again when the catalog brand is already at the start", () => {
        expect(
            buildInitialSearchFromRow(
                row({ parsed: { brand: null, product_name: "Yves Saint Laurent Black Opium" } }),
                [yslRule],
            ),
        ).toBe("Yves Saint Laurent Black Opium");
    });
});
