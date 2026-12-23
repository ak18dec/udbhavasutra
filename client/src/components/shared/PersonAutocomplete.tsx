
import { useId, useMemo, useState } from 'react'
import { Autocomplete as AutocompletePrimitive } from '@base-ui/react/autocomplete'

import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'

type FamilyMember = {
  id: string
  name: string
  group: string
  detail: string
  initials: string
}

type FamilyMemberAutocompleteProps = {
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  ariaLabel?: string
}

const familyMembers: FamilyMember[] = [
  {
    id: 'aarav',
    name: 'Aarav Deshmukh',
    group: 'My Immediate Family',
    detail: 'Self · Generation 4',
    initials: 'AD',
  },
  {
    id: 'vikram',
    name: 'Vikram Deshmukh',
    group: 'My Immediate Family',
    detail: 'Father · Generation 3',
    initials: 'VD',
  },
  {
    id: 'raghavan',
    name: 'Raghavan Deshmukh',
    group: 'Paternal Branch',
    detail: 'Grandfather · Generation 2',
    initials: 'RD',
  },
  {
    id: 'vasudha',
    name: 'Vasudha Rao',
    group: 'Paternal Branch',
    detail: 'Grandfather’s Sister',
    initials: 'VR',
  },
  {
    id: 'anjali',
    name: 'Anjali Rao',
    group: 'Extended Family',
    detail: 'Cousin',
    initials: 'AR',
  },
  {
    id: 'devika',
    name: 'Devika Rao',
    group: 'Extended Family',
    detail: 'Cousin’s Daughter',
    initials: 'DR',
  },
  {
    id: 'meera',
    name: 'Meera Deshmukh',
    group: 'Extended Family',
    detail: 'Family Member',
    initials: 'MD',
  },
  {
    id: 'rohan',
    name: 'Rohan Kulkarni',
    group: 'Extended Family',
    detail: 'Family Member',
    initials: 'RK',
  },
]

const groupMembers = (members: FamilyMember[]) => {
  const groups = new Map<string, FamilyMember[]>()

  members.forEach((member) => {
    const existing = groups.get(member.group) ?? []
    groups.set(member.group, [...existing, member])
  })

  return Array.from(groups, ([group, items]) => ({
    group,
    items,
  }))
}

export const PersonAutocomplete = ({
  value,
  onValueChange,
  placeholder = 'Search family member',
  ariaLabel = 'Search family member',
}: FamilyMemberAutocompleteProps) => {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const { contains } = AutocompletePrimitive.useFilter({
    sensitivity: 'base',
  })

  const groupedMembers = useMemo(
    () => groupMembers(familyMembers),
    [],
  )

  const filteredItems = useMemo(() => {
    if (!value) return groupedMembers

    return groupedMembers
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (member) =>
            contains(member.name, value) ||
            contains(member.group, value) ||
            contains(member.detail, value),
        ),
      }))
      .filter((group) => group.items.length > 0)
  }, [value, groupedMembers, contains])

  return (
    <div className="w-full min-w-0">
      <Autocomplete
        items={filteredItems}
        value={value}
        onValueChange={onValueChange}
        open={open}
        onOpenChange={setOpen}
        itemToStringValue={(item) => item.name}
        filter={null}
        autoHighlight
      >
        <AutocompleteInput
          id={id}
          placeholder={placeholder}
          aria-label={ariaLabel}
          showClear={isFocused && value.length > 0}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {open && (
          <AutocompleteContent className="pt-0">
            {filteredItems.length === 0 ? (
              <AutocompleteEmpty>
                No matching family members found.
              </AutocompleteEmpty>
            ) : (
              <AutocompleteList className="not-empty:py-0">
                {(group) => (
                  <AutocompleteGroup
                    key={group.group}
                    items={group.items}
                    className="py-0"
                  >
                    <AutocompleteGroupLabel className="sticky top-0 z-10 mr-1.5 bg-background py-2.5 text-xs font-medium text-muted-foreground">
                      {group.group}
                    </AutocompleteGroupLabel>

                    <AutocompleteCollection>
                      {(member) => (
                        <AutocompleteItem
                          key={member.id}
                          value={member}
                          className="flex items-center gap-3 rounded-lg"
                        >
                          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-foreground">
                            {member.initials}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-medium">
                              {member.name}
                            </div>

                            <div className="truncate text-xs text-muted-foreground">
                              {member.detail}
                            </div>
                          </div>
                        </AutocompleteItem>
                      )}
                    </AutocompleteCollection>
                  </AutocompleteGroup>
                )}
              </AutocompleteList>
            )}
          </AutocompleteContent>
        )}
      </Autocomplete>
    </div>
  )
}