/**
 * Categories Screen Styles
 */
import { StyleSheet } from 'react-native';
import { AppColors } from '@/constants/theme';

export const createStyles = (c: AppColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: c.background,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerText: {
    flex: 1,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: c.text,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 16,
    color: c.textMuted,
    marginBottom: 16,
  },
  refreshButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: c.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },

  /* sub-category groups */
  groupRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  groupChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: c.primaryBorder,
    backgroundColor: c.surface,
  },
  groupChipActive: {
    backgroundColor: c.primary,
    borderColor: c.primary,
  },
  groupChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: c.text,
  },
  groupChipTextActive: {
    color: c.onPrimary,
  },

  /* category grid */
  gridWrapper: {
    justifyContent: 'space-between',
  },
  gridContent: {
    paddingBottom: 120,
  },
  categoryCard: {
    width: '48%',
    marginBottom: 16,
  },
  card: {
    borderRadius: 16,
    backgroundColor: c.surface,
    borderWidth: 1,
    borderColor: c.border,
    overflow: 'hidden',
  },
  cover: {
    height: 120,
    backgroundColor: c.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  iconBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: c.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '700',
    color: c.text,
    textAlign: 'center',
    marginBottom: 2,
  },
  categoryCount: {
    fontSize: 12,
    color: c.textMuted,
  },
  emptyText: {
    textAlign: 'center',
    color: c.textMuted,
    paddingVertical: 24,
  },

  /* featured brands */
  brandsSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: c.text,
    marginBottom: 12,
  },
  brandsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  brandChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    paddingLeft: 8,
    paddingRight: 16,
    borderRadius: 28,
    backgroundColor: c.surface,
    borderWidth: 1,
    borderColor: c.border,
  },
  brandAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: c.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandInitial: {
    fontSize: 16,
    fontWeight: '800',
    color: c.primary,
  },
  brandName: {
    fontSize: 14,
    fontWeight: '700',
    color: c.text,
    maxWidth: 140,
  },
  brandCount: {
    fontSize: 11,
    color: c.textMuted,
  },

  /* states */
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  errorText: {
    fontSize: 16,
    color: c.danger,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 16,
  },
});
