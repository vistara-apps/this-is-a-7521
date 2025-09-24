import React from 'react'
import { useApp } from '../contexts/AppContext'
import { X, Check, Crown } from 'lucide-react'

function SubscriptionModal() {
  const { state, dispatch } = useApp()

  if (!state.showSubscriptionModal) return null

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        '10 minutes processing/month',
        '5 clips/month',
        'Basic AI features',
        '720p export quality',
      ],
      current: state.user.subscriptionTier === 'free',
      buttonText: 'Current Plan',
      disabled: true,
    },
    {
      name: 'Creator',
      price: '$5',
      period: 'month',
      features: [
        '60 minutes processing/month',
        'Unlimited clips',
        'Advanced AI features',
        '1080p export quality',
        'Priority processing',
      ],
      current: state.user.subscriptionTier === 'creator',
      buttonText: 'Upgrade to Creator',
      popular: true,
    },
    {
      name: 'Pro',
      price: '$15',
      period: 'month',
      features: [
        '300 minutes processing/month',
        'Unlimited clips',
        'All AI features',
        '4K export quality',
        'Priority processing',
        'Custom branding',
        'API access',
      ],
      current: state.user.subscriptionTier === 'pro',
      buttonText: 'Upgrade to Pro',
    },
  ]

  const handleUpgrade = (planName) => {
    // In a real app, this would integrate with a payment processor
    dispatch({
      type: 'UPDATE_USER',
      payload: {
        subscriptionTier: planName.toLowerCase(),
        maxProcessedMinutes: planName === 'Creator' ? 60 : planName === 'Pro' ? 300 : 10,
      },
    })
    dispatch({ type: 'HIDE_SUBSCRIPTION_MODAL' })
    alert(`Upgraded to ${planName} plan! (Demo mode)`)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Crown className="w-6 h-6 text-accent" />
            <h2 className="text-2xl font-bold">Upgrade Your Plan</h2>
          </div>
          <button
            onClick={() => dispatch({ type: 'HIDE_SUBSCRIPTION_MODAL' })}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="text-center mb-8">
            <p className="text-lg text-gray-600">
              Unlock the full power of AI-driven video editing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative border rounded-lg p-6 ${
                  plan.popular
                    ? 'border-primary shadow-lg scale-105'
                    : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    {plan.price !== '$0' && (
                      <span className="text-gray-600">/{plan.period}</span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-green-600" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => !plan.disabled && handleUpgrade(plan.name)}
                  disabled={plan.disabled}
                  className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
                    plan.current
                      ? 'bg-gray-100 text-gray-600 cursor-not-allowed'
                      : plan.popular
                      ? 'bg-primary text-white hover:opacity-90'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  {plan.current ? 'Current Plan' : plan.buttonText}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center text-sm text-gray-600">
            <p>All plans include a 7-day free trial. Cancel anytime.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionModal