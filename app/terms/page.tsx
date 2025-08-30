import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Scale, AlertCircle, CheckCircle } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
              Terms of Service
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Terms and
              <span className="text-blue-600 block">Conditions</span>
            </h1>
            <p className="text-xl text-gray-600">
              Last updated: January 2025
            </p>
          </div>

          <Card className="border-0 shadow-xl bg-white">
            <CardContent className="p-8 md:p-12 prose max-w-none">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                <div className="text-center">
                  <FileText className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Agreement</p>
                </div>
                <div className="text-center">
                  <Scale className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Fair Terms</p>
                </div>
                <div className="text-center">
                  <AlertCircle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Important Info</p>
                </div>
                <div className="text-center">
                  <CheckCircle className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Compliance</p>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceptance of Terms</h2>
                  <p className="text-gray-600">
                    By accessing and using Liven Overseas Ltd. services, you accept and agree to be bound by 
                    the terms and provision of this agreement.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Service Provision</h2>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>We provide consultation and assistance services for international opportunities</li>
                    <li>Service outcomes depend on various factors including government policies and regulations</li>
                    <li>We maintain professional standards but cannot guarantee specific results</li>
                    <li>All services are subject to applicable laws and regulations</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Client Responsibilities</h2>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Provide accurate and complete information</li>
                    <li>Submit required documents in a timely manner</li>
                    <li>Pay service fees as agreed upon</li>
                    <li>Follow legal requirements and guidelines</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
                  <p className="text-gray-600">
                    Liven Overseas Ltd. shall not be liable for any indirect, incidental, special, 
                    consequential, or punitive damages arising from the use of our services.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
                  <p className="text-gray-600">
                    For questions regarding these terms, contact us at legal@livenoverseas.com 
                    or call +880-123-456789.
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