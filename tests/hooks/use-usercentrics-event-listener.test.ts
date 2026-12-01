import { act, cleanup, fireEvent, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, it, vi } from 'vitest'

import { useUsercentricsEventListener } from '../../src/hooks/use-usercentrics-event-listener.js'
import { type ConsentDetails, type UCUICMPEvent, UCUICMPEventType, UCUIView, type UCWindow } from '../../src/types.js'
import { getConsentDetails, hasUserInteracted, isOpen } from '../../src/utils.js'

vi.mock('../../src/utils.js', () => ({
    getConsentDetails: vi.fn(),
    getConsentsFromLocalStorage: vi.fn().mockReturnValue({}),
    hasUserInteracted: vi.fn().mockReturnValue(false),
    isOpen: vi.fn().mockReturnValue(false),
    setUserHasInteracted: vi.fn(),
}))

vi.useFakeTimers()

const ucUICMPEvent = (type: UCUICMPEventType): UCUICMPEvent =>
    new CustomEvent('UC_UI_CMP_EVENT', { detail: { type } }) as UCUICMPEvent

const details: ConsentDetails = {
    consent: {
        status: 'ALL_DENIED',
        required: false,
        language: 'en',
        setting: { id: 'test', type: 'test', version: '1' },
    },
    services: {},
}

describe('Usercentrics', () => {
    describe('hooks', () => {
        beforeEach(() => {
            vi.clearAllMocks()
            vi.mocked(getConsentDetails).mockReset().mockResolvedValue(details)
        })

        afterEach(() => {
            cleanup()
        })

        describe('useUsercentricsEventListener', () => {
            it('should return "isClientSide: true"', ({ expect }) => {
                const { result } = renderHook(() => useUsercentricsEventListener({}))

                expect(result.current).toEqual(
                    expect.objectContaining({
                        isClientSide: true,
                        isInitialized: false,
                        hasInteracted: false,
                    }),
                )
            })

            it('should return "isInitialized: true" when "__ucCmp" in window', async ({ expect }) => {
                ;(window as UCWindow).__ucCmp = {} as UCWindow['__ucCmp']

                const { result } = renderHook(() => useUsercentricsEventListener({}))

                await act(async () => {})

                expect(result.current).toEqual(
                    expect.objectContaining({
                        isClientSide: true,
                        isInitialized: true,
                        isOpen: false,
                        hasInteracted: false,
                    }),
                )

                delete (window as UCWindow).__ucCmp
            })

            it('should return "isOpen: true" when "UC_UI" in window and dialog already visible', async ({ expect }) => {
                ;(window as UCWindow).__ucCmp = {} as UCWindow['__ucCmp']

                vi.mocked(isOpen).mockReturnValueOnce(true)

                const { result } = renderHook(() => useUsercentricsEventListener({}))

                await act(async () => {})

                expect(result.current).toEqual(
                    expect.objectContaining({
                        isClientSide: true,
                        isInitialized: true,
                        isOpen: true,
                        hasInteracted: false,
                    }),
                )

                delete (window as UCWindow).__ucCmp
            })

            it('should set "isInitialized: true" after consent details load following "UC_UI_INITIALIZED"', async ({
                expect,
            }) => {
                const deferred = Promise.withResolvers<ConsentDetails>()
                vi.mocked(getConsentDetails).mockReturnValueOnce(deferred.promise)
                const { result } = renderHook(() => useUsercentricsEventListener({}))

                expect(result.current).toEqual(
                    expect.objectContaining({
                        isClientSide: true,
                        isInitialized: false,
                        hasInteracted: false,
                        isFailed: false,
                    }),
                )

                fireEvent(window, new Event('UC_UI_INITIALIZED'))
                expect(result.current.isInitialized).toBe(false)

                await act(async () => deferred.resolve(details))

                expect(result.current).toEqual(
                    expect.objectContaining({
                        isClientSide: true,
                        isInitialized: true,
                        hasInteracted: false,
                        isFailed: false,
                    }),
                )

                act(() => {
                    vi.runAllTimers()
                })

                expect(result.current.isFailed).toEqual(false)
            })

            it('should set "isFailed: true" after timeout if not yet initialized', ({ expect }) => {
                const { result } = renderHook(() => useUsercentricsEventListener({}))

                act(() => {
                    vi.runAllTimers()
                })

                expect(result.current.isFailed).toEqual(true)
            })

            it('should time out if consent details reject when the CMP is already present', async ({ expect }) => {
                vi.mocked(getConsentDetails).mockRejectedValueOnce(new Error('CMP unavailable'))
                ;(window as UCWindow).__ucCmp = {} as UCWindow['__ucCmp']
                const { result } = renderHook(() => useUsercentricsEventListener({}))

                await act(async () => {})
                expect(result.current.isInitialized).toBe(false)
                act(() => {
                    vi.runAllTimers()
                })
                expect(result.current.isFailed).toBe(true)

                delete (window as UCWindow).__ucCmp
            })

            it('should time out if consent details reject after the initialization event', async ({ expect }) => {
                vi.mocked(getConsentDetails).mockRejectedValueOnce(new Error('CMP unavailable'))
                const { result } = renderHook(() => useUsercentricsEventListener({}))
                fireEvent(window, new Event('UC_UI_INITIALIZED'))

                await act(async () => {})
                expect(result.current.isInitialized).toBe(false)
                act(() => {
                    vi.runAllTimers()
                })
                expect(result.current.isFailed).toBe(true)
            })

            it('should remove the initialization listener on cleanup', ({ expect }) => {
                const { unmount } = renderHook(() => useUsercentricsEventListener({}))
                unmount()
                fireEvent(window, new Event('UC_UI_INITIALIZED'))
                expect(getConsentDetails).not.toHaveBeenCalled()
            })

            it('should return "hasInteracted: true" when user has interacted with UC previously', ({ expect }) => {
                vi.mocked(hasUserInteracted).mockReturnValueOnce(true)

                const { result } = renderHook(() => useUsercentricsEventListener({}))

                expect(result.current).toEqual(
                    expect.objectContaining({
                        isClientSide: true,
                        isInitialized: false,
                        hasInteracted: true,
                    }),
                )
            })

            describe('Reacting to UC window events', () => {
                it('should return "isOpen: true" on UC_UI_VIEW_CHANGED -> FIST_LAYER event', ({ expect }) => {
                    const { result } = renderHook(() => useUsercentricsEventListener({}))

                    expect(result.current).toEqual(expect.objectContaining({ isOpen: false }))

                    fireEvent(
                        window,
                        new CustomEvent('UC_UI_VIEW_CHANGED', {
                            detail: { view: UCUIView.FIRST_LAYER },
                        }),
                    )

                    expect(result.current).toEqual(expect.objectContaining({ isOpen: true }))
                })

                it('should return "isOpen: false" on UC_UI_VIEW_CHANGED -> NONE event', ({ expect }) => {
                    const { result } = renderHook(() => useUsercentricsEventListener({}))

                    expect(result.current).toEqual(expect.objectContaining({ isOpen: false }))

                    fireEvent(
                        window,
                        new CustomEvent('UC_UI_VIEW_CHANGED', {
                            detail: { view: UCUIView.NONE },
                        }),
                    )

                    expect(result.current).toEqual(expect.objectContaining({ isOpen: false }))
                })

                it('should return "isOpen: false, hasInteracted: true" on ACCEPT_ALL event', ({ expect }) => {
                    const { result } = renderHook(() => useUsercentricsEventListener({}))

                    expect(result.current).toEqual(expect.objectContaining({ isOpen: false, hasInteracted: false }))

                    fireEvent(window, ucUICMPEvent(UCUICMPEventType.ACCEPT_ALL))

                    expect(result.current).toEqual(expect.objectContaining({ isOpen: false, hasInteracted: true }))
                })

                it('should return "isOpen: false, hasInteracted: true" on DENY_ALL event', ({ expect }) => {
                    const { result } = renderHook(() => useUsercentricsEventListener({}))

                    expect(result.current).toEqual(expect.objectContaining({ isOpen: false, hasInteracted: false }))

                    fireEvent(window, ucUICMPEvent(UCUICMPEventType.DENY_ALL))

                    expect(result.current).toEqual(expect.objectContaining({ isOpen: false, hasInteracted: true }))
                })

                it('should return "isOpen: false, hasInteracted: true" on SAVE event', ({ expect }) => {
                    const { result } = renderHook(() => useUsercentricsEventListener({}))

                    expect(result.current).toEqual(expect.objectContaining({ isOpen: false, hasInteracted: false }))

                    fireEvent(window, ucUICMPEvent(UCUICMPEventType.SAVE))

                    expect(result.current).toEqual(expect.objectContaining({ isOpen: false, hasInteracted: true }))
                })
            })
        })
    })
})
