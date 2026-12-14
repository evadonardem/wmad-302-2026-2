/**
 * Search Screen Styles - Shared base
 */
import { StyleSheet } from 'react-native';
import { AppColors } from '@/constants/theme';

export const createStyles = (c: AppColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: c.background,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  searchBarContainer: {
    marginBottom: 16,
  },
  searchInput: {
    height: 52,
    backgroundColor: c.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: c.border,
    paddingHorizontal: 16,
    fontSize: 16,
    color: c.text,
  },
  clearButton: {
    padding: 8,
  },
  searchButton: {
    backgroundColor: c.primary,
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
  },
  filterSection: {
    marginBottom: 20,
  },
  sortSection: {
    marginBottom: 20,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: c.text,
    marginBottom: 12,
  },
  filterList: {
    paddingHorizontal: 4,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: c.border,
    backgroundColor: c.surface,
  },
  filterChipSelected: {
    backgroundColor: c.primary,
    borderColor: c.primary,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: c.primary,
  },
  filterChipTextSelected: {
    color: c.onPrimary,
  },
  sortOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sortChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: c.border,
    backgroundColor: c.surface,
  },
  sortChipSelected: {
    backgroundColor: c.primary,
    borderColor: c.primary,
  },
  sortChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: c.primary,
  },
  sortChipTextSelected: {
    color: c.onPrimary,
  },
  resultsSection: {
    marginTop: 8,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: c.text,
    marginBottom: 16,
  },
  resultsList: {
    paddingBottom: 20,
  },
  resultCard: {
    marginBottom: 8,
  },
  card: {
    borderRadius: 12,
    backgroundColor: c.surface,
  },
  resultContent: {
    flexDirection: 'row',
    padding: 12,
  },
  resultImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  resultInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  resultCategory: {
    fontSize: 11,
    color: c.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  resultTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: c.text,
    marginBottom: 4,
  },
  resultPrice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  currentPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: c.primary,
  },
  originalPrice: {
    fontSize: 13,
    color: c.textFaint,
    textDecorationLine: 'line-through',
  },
  resultMeta: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 4,
  },
  difficultyChip: {
    backgroundColor: c.warningSoft,
  },
  cuisineChip: {
    backgroundColor: c.successSoft,
  },
  resultDetails: {
    fontSize: 12,
    color: c.textMuted,
  },
  loadingCenter: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyState: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: c.text,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: c.textMuted,
    marginTop: 4,
  },
  separator: {
    height: 8,
  },
  guideContainer: {
    marginTop: 24,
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