/**
 * Cart Screen Styles - Marketplace
 */
import { StyleSheet } from 'react-native';
import { AppColors } from '@/constants/theme';

export const createStyles = (c: AppColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: c.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: c.textMuted,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: c.text,
    marginTop: 20,
  },
  emptyText: {
    fontSize: 16,
    color: c.textMuted,
    marginTop: 8,
    textAlign: 'center',
  },
  browseButton: {
    marginTop: 24,
    borderRadius: 8,
    height: 52,
  },
  buttonContent: {
    paddingHorizontal: 32,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 200, // Space for summary
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: c.text,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: c.surface,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    elevation: 1,
    shadowColor: c.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: c.surfaceAlt,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: c.text,
    marginBottom: 4,
  },
  itemPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  itemCurrentPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: c.primary,
  },
  itemOriginalPrice: {
    fontSize: 13,
    color: c.textFaint,
    textDecorationLine: 'line-through',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    color: c.text,
    minWidth: 30,
    textAlign: 'center',
  },
  separator: {
    height: 8,
  },
  summaryContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: c.surface,
    borderTopWidth: 1,
    borderTopColor: c.border,
    padding: 20,
    paddingBottom: 30,
    elevation: 8,
    shadowColor: c.shadow,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: c.textMuted,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: c.text,
  },
  discountValue: {
    fontSize: 14,
    fontWeight: '600',
    color: c.success,
  },
  summaryRowDivider: {
    height: 1,
    backgroundColor: c.border,
    marginVertical: 12,
  },
  summaryRowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  summaryLabelTotal: {
    fontSize: 18,
    fontWeight: '700',
    color: c.text,
  },
  summaryValueTotal: {
    fontSize: 18,
    fontWeight: '700',
    color: c.primary,
  },
  checkoutButton: {
    borderRadius: 8,
    height: 52,
  },
  guideContainer: {
    margin: 16,
    padding: 16,
    backgroundColor: c.primarySoft,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: c.primaryBorder,
  },
  guideTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: c.primary,
    marginBottom: 8,
  },
  guideText: {
    fontSize: 13,
    color: c.text,
    lineHeight: 20,
  },
});