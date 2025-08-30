import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Eye, Lock, Users } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
              Privacy Policy
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Your Privacy
              <span className="text-blue-600 block">Matters to Us</span>
            </h1>
            <p className="text-xl text-gray-600">
              Last updated: January 2025
            </p>
          </div>

          <Card className="border-0 shadow-xl bg-white">
            <CardContent className="p-8 md:p-12 prose max-w-none">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                <div className="text-center">
                  <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Data Protection</p>
                </div>
                <div className="text-center">
                  <Eye className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Transparency</p>
                </div>
                <div className="text-center">
                  <Lock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Security</p>
                </div>
                <div className="text-center">
                  <Users className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">User Control</p>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
                  <p className="text-gray-600 mb-4">
                    We collect information you provide directly to us, such as when you create an account, 
                    request our services, or contact us for support.
                  </p>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Personal identification information (name, email, phone number)</li>
                    <li>Professional and educational background</li>
                    <li>Travel and visa requirements</li>
                    <li>Service preferences and communication history</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Provide and improve our services</li>
                    <li>Process visa applications and travel bookings</li>
                    <li>Communicate with you about our services</li>
                    <li>Comply with legal and regulatory requirements</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
                  <p className="text-gray-600">
                    We implement appropriate security measures to protect your personal information 
                    against unauthorized access, alteration, disclosure, or destruction.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
                  <p className="text-gray-600">
                    If you have any questions about this Privacy Policy, please contact us at 
                    privacy@livenoverseas.com or call +880-123-456789.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}